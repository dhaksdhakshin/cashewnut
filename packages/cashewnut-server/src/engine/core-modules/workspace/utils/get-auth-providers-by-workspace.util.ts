import { isDefined } from 'cashewnut-shared/utils';

import {
  SSOIdentityProviderStatus,
  type WorkspaceSSOIdentityProviderEntity,
} from 'src/engine/core-modules/sso/workspace-sso-identity-provider.entity';
import { type AuthProvidersDTO } from 'src/engine/core-modules/workspace/dtos/public-workspace-data.dto';
import { type WorkspaceEntity } from 'src/engine/core-modules/workspace/workspace.entity';

export const getAuthProvidersByWorkspace = ({
  workspace,
  systemEnabledProviders,
}: {
  workspace: Pick<
    WorkspaceEntity,
    | 'isGoogleAuthEnabled'
    | 'isGithubAuthEnabled'
    | 'isPasswordAuthEnabled'
    | 'isMicrosoftAuthEnabled'
    | 'workspaceSSOIdentityProviders'
  >;
  systemEnabledProviders: AuthProvidersDTO;
}) => {
  return {
    google: workspace.isGoogleAuthEnabled && systemEnabledProviders.google,
    github: workspace.isGithubAuthEnabled && systemEnabledProviders.github,
    magicLink: false,
    password:
      workspace.isPasswordAuthEnabled && systemEnabledProviders.password,
    microsoft:
      workspace.isMicrosoftAuthEnabled && systemEnabledProviders.microsoft,
    sso: workspace.workspaceSSOIdentityProviders
      .map((identityProvider: WorkspaceSSOIdentityProviderEntity) =>
        identityProvider.status === SSOIdentityProviderStatus.Active
          ? {
              id: identityProvider.id,
              name: identityProvider.name,
              type: identityProvider.type,
              status: identityProvider.status,
              issuer: identityProvider.issuer,
            }
          : undefined,
      )
      .filter(isDefined),
  };
};
