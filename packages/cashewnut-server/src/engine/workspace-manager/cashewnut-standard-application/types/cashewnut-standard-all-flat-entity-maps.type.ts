import { type AllFlatEntityMaps } from 'src/engine/metadata-modules/flat-entity/types/all-flat-entity-maps.type';
import { type MetadataToFlatEntityMapsKey } from 'src/engine/metadata-modules/flat-entity/types/metadata-to-flat-entity-maps-key';
import { type CASHEWNUT_STANDARD_ALL_METADATA_NAME } from 'src/engine/workspace-manager/cashewnut-standard-application/constants/cashewnut-standard-all-metadata-name.constant';

export type CashewnutStandardAllFlatEntityMaps = Pick<
  AllFlatEntityMaps,
  MetadataToFlatEntityMapsKey<
    (typeof CASHEWNUT_STANDARD_ALL_METADATA_NAME)[number]
  >
>;
