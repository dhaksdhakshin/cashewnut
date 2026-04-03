import { CASHEWNUT_STANDARD_APPLICATION } from 'src/engine/workspace-manager/cashewnut-standard-application/constants/cashewnut-standard-applications';
import { type WorkspaceMigrationBuilderOptions } from 'src/engine/workspace-manager/workspace-migration/workspace-migration-builder/types/workspace-migration-builder-options.type';

export const isCallerCashewnutStandardApp = (
  buildOptions: WorkspaceMigrationBuilderOptions,
) =>
  buildOptions.applicationUniversalIdentifier ===
  CASHEWNUT_STANDARD_APPLICATION.universalIdentifier;
