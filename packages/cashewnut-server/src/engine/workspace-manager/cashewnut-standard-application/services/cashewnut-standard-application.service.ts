import { Injectable } from '@nestjs/common';

import { STANDARD_OBJECTS } from 'cashewnut-shared/metadata';
import { isDefined } from 'cashewnut-shared/utils';

import { ApplicationService } from 'src/engine/core-modules/application/application.service';
import { CashewnutConfigService } from 'src/engine/core-modules/cashewnut-config/cashewnut-config.service';
import { MetadataFlatEntity } from 'src/engine/metadata-modules/flat-entity/types/metadata-flat-entity.type';
import { findFlatEntityByUniversalIdentifier } from 'src/engine/metadata-modules/flat-entity/utils/find-flat-entity-by-universal-identifier.util';
import { getMetadataFlatEntityMapsKey } from 'src/engine/metadata-modules/flat-entity/utils/get-metadata-flat-entity-maps-key.util';
import { getSubFlatEntityMapsByApplicationIdsOrThrow } from 'src/engine/metadata-modules/flat-entity/utils/get-sub-flat-entity-maps-by-application-ids-or-throw.util';
import { FlatView } from 'src/engine/metadata-modules/flat-view/types/flat-view.type';
import { GlobalWorkspaceOrmManager } from 'src/engine/cashewnut-orm/global-workspace-datasource/global-workspace-orm.manager';
import { buildSystemAuthContext } from 'src/engine/cashewnut-orm/utils/build-system-auth-context.util';
import { WorkspaceCacheService } from 'src/engine/workspace-cache/services/workspace-cache.service';
import { CASHEWNUT_STANDARD_ALL_METADATA_NAME } from 'src/engine/workspace-manager/cashewnut-standard-application/constants/cashewnut-standard-all-metadata-name.constant';
import { computeCashewnutStandardApplicationAllFlatEntityMaps } from 'src/engine/workspace-manager/cashewnut-standard-application/utils/cashewnut-standard-application-all-flat-entity-maps.constant';
import { WorkspaceMigrationBuilderException } from 'src/engine/workspace-manager/workspace-migration/exceptions/workspace-migration-builder-exception';
import { WorkspaceMigrationValidateBuildAndRunService } from 'src/engine/workspace-manager/workspace-migration/services/workspace-migration-validate-build-and-run-service';
import { FromToAllUniversalFlatEntityMaps } from 'src/engine/workspace-manager/workspace-migration/types/workspace-migration-orchestrator.type';
import { FavoriteWorkspaceEntity } from 'src/modules/favorite/standard-objects/favorite.workspace-entity';

// TODO completely deprecate this file once we've created the cashewnut-standard cashewnut-app manifest
@Injectable()
export class CashewnutStandardApplicationService {
  constructor(
    private readonly applicationService: ApplicationService,
    private readonly cashewnutConfigService: CashewnutConfigService,
    private readonly workspaceMigrationValidateBuildAndRunService: WorkspaceMigrationValidateBuildAndRunService,
    private readonly workspaceCacheService: WorkspaceCacheService,
    private readonly globalWorkspaceOrmManager: GlobalWorkspaceOrmManager,
  ) {}

  // Note: To remove and handle natively in validateBuildAndRun after favorite migration to metadata
  private async createManyFavorite({
    flatViews,
    workspaceId,
  }: {
    flatViews: FlatView[];
    workspaceId: string;
  }) {
    const authContext = buildSystemAuthContext(workspaceId);

    await this.globalWorkspaceOrmManager.executeInWorkspaceContext(async () => {
      const favoriteRepository =
        await this.globalWorkspaceOrmManager.getRepository<FavoriteWorkspaceEntity>(
          workspaceId,
          'favorite',
        );

      const favoriteCount = await favoriteRepository.count();
      const favoriteToCreate = flatViews.map((flatView, index) => ({
        viewId: flatView.id,
        position: favoriteCount + index,
      }));

      await favoriteRepository.insert(favoriteToCreate);
    }, authContext);
  }

  async synchronizeCashewnutStandardApplicationOrThrow({
    workspaceId,
  }: {
    workspaceId: string;
  }) {
    const { cashewnutStandardFlatApplication } =
      await this.applicationService.findWorkspaceCashewnutStandardAndCustomApplicationOrThrow(
        {
          workspaceId,
        },
      );
    const { featureFlagsMap, ...fromCashewnutStandardAllFlatEntityMaps } =
      await this.workspaceCacheService.getOrRecompute(workspaceId, [
        ...CASHEWNUT_STANDARD_ALL_METADATA_NAME.map(getMetadataFlatEntityMapsKey),
        'featureFlagsMap',
      ]);
    const shouldIncludeRecordPageLayouts = this.cashewnutConfigService.get(
      'SHOULD_SEED_STANDARD_RECORD_PAGE_LAYOUTS',
    );

    const {
      allFlatEntityMaps: toCashewnutStandardAllFlatEntityMaps,
      idByUniversalIdentifierByMetadataName,
    } = computeCashewnutStandardApplicationAllFlatEntityMaps({
      now: new Date().toISOString(),
      workspaceId,
      cashewnutStandardApplicationId: cashewnutStandardFlatApplication.id,
      shouldIncludeRecordPageLayouts,
    });

    const fromToAllFlatEntityMaps: FromToAllUniversalFlatEntityMaps = {};

    for (const metadataName of CASHEWNUT_STANDARD_ALL_METADATA_NAME) {
      const flatEntityMapsKey = getMetadataFlatEntityMapsKey(metadataName);
      const fromFlatEntityMaps =
        fromCashewnutStandardAllFlatEntityMaps[flatEntityMapsKey];
      const fromTo = {
        from: getSubFlatEntityMapsByApplicationIdsOrThrow<
          MetadataFlatEntity<typeof metadataName>
        >({
          applicationIds: [cashewnutStandardFlatApplication.id],
          flatEntityMaps: fromFlatEntityMaps,
        }),
        to: toCashewnutStandardAllFlatEntityMaps[flatEntityMapsKey],
      };

      // @ts-expect-error Metadata flat entity maps cache key and metadataName colliding
      fromToAllFlatEntityMaps[flatEntityMapsKey] = fromTo;
    }

    const validateAndBuildResult =
      await this.workspaceMigrationValidateBuildAndRunService.validateBuildAndRunWorkspaceMigrationFromTo(
        {
          buildOptions: {
            isSystemBuild: true,
            inferDeletionFromMissingEntities: true,
            applicationUniversalIdentifier:
              cashewnutStandardFlatApplication.universalIdentifier,
          },
          fromToAllFlatEntityMaps,
          workspaceId,
          additionalCacheDataMaps: {
            featureFlagsMap,
          },
          idByUniversalIdentifierByMetadataName,
        },
      );

    if (validateAndBuildResult.status === 'fail') {
      throw new WorkspaceMigrationBuilderException(
        validateAndBuildResult,
        'Multiple validation errors occurred while synchronizing cashewnut-standard application',
      );
    }

    const { flatViewMaps } = await this.workspaceCacheService.getOrRecompute(
      workspaceId,
      ['flatViewMaps'],
    );

    const flatViews = [
      STANDARD_OBJECTS.company.views.allCompanies.universalIdentifier,
      STANDARD_OBJECTS.dashboard.views.allDashboards.universalIdentifier,
      STANDARD_OBJECTS.note.views.allNotes.universalIdentifier,
      STANDARD_OBJECTS.opportunity.views.allOpportunities.universalIdentifier,
      STANDARD_OBJECTS.person.views.allPeople.universalIdentifier,
      STANDARD_OBJECTS.task.views.allTasks.universalIdentifier,
      STANDARD_OBJECTS.workflow.views.allWorkflows.universalIdentifier,
    ]
      .map((universalIdentifier) =>
        findFlatEntityByUniversalIdentifier({
          flatEntityMaps: flatViewMaps,
          universalIdentifier,
        }),
      )
      .filter(isDefined);

    await this.createManyFavorite({
      flatViews,
      workspaceId,
    });
  }
}
