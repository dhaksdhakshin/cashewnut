import { CASHEWNUT_STANDARD_APPLICATION } from 'src/engine/workspace-manager/cashewnut-standard-application/constants/cashewnut-standard-applications';
import { type UniversalSyncableFlatEntity } from 'src/engine/workspace-manager/workspace-migration/universal-flat-entity/types/universal-flat-entity-from.type';

export const belongsToCashewnutStandardApp = <
  T extends UniversalSyncableFlatEntity,
>({
  applicationUniversalIdentifier,
}: T) =>
  applicationUniversalIdentifier ===
  CASHEWNUT_STANDARD_APPLICATION.universalIdentifier;
