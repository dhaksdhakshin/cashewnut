import { computeMetadataNameFromLabel } from 'cashewnut-shared/metadata';

import { isCallerCashewnutStandardApp } from 'src/engine/metadata-modules/utils/is-caller-cashewnut-standard-app.util';
import { type UniversalFlatObjectMetadata } from 'src/engine/workspace-manager/workspace-migration/universal-flat-entity/types/universal-flat-object-metadata.type';
import { type WorkspaceMigrationBuilderOptions } from 'src/engine/workspace-manager/workspace-migration/workspace-migration-builder/types/workspace-migration-builder-options.type';

export const areFlatObjectMetadataNamesSyncedWithLabels = ({
  flatObjectMetadata,
  buildOptions,
}: {
  buildOptions: WorkspaceMigrationBuilderOptions;
  flatObjectMetadata: Pick<
    UniversalFlatObjectMetadata,
    'namePlural' | 'nameSingular' | 'labelPlural' | 'labelSingular'
  >;
}) => {
  const [computedSingularName, computedPluralName] = [
    flatObjectMetadata.labelSingular,
    flatObjectMetadata.labelPlural,
  ].map((label) =>
    computeMetadataNameFromLabel({
      label,
      applyCustomSuffix: !isCallerCashewnutStandardApp(buildOptions),
    }),
  );

  return (
    flatObjectMetadata.nameSingular === computedSingularName &&
    flatObjectMetadata.namePlural === computedPluralName
  );
};
