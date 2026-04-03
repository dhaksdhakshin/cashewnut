import { type ApplicationManifest } from 'cashewnut-shared/application';

export type ApplicationConfig = Omit<
  ApplicationManifest,
  | 'packageJsonChecksum'
  | 'yarnLockChecksum'
  | 'apiClientChecksum'
  | 'postInstallLogicFunctionUniversalIdentifier'
  | 'preInstallLogicFunctionUniversalIdentifier'
>;
