import { SettingsPath } from 'cashewnut-shared/types';

import { getSettingsPath } from 'cashewnut-shared/utils';

import { SettingsPageContainer } from '@/settings/components/SettingsPageContainer';

import { SettingsRolesList } from '@/settings/roles/components/SettingsRolesList';
import { settingsRolesIsLoadingState } from '@/settings/roles/states/settingsRolesIsLoadingState';
import { SubMenuTopBarContainer } from '@/ui/layout/page/components/SubMenuTopBarContainer';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { Trans, useLingui } from '@lingui/react/macro';
import { H3Title } from 'cashewnut-ui/display';

export const SettingsRolesContainer = () => {
  const { t } = useLingui();

  const settingsRolesIsLoading = useAtomStateValue(settingsRolesIsLoadingState);

  if (settingsRolesIsLoading) {
    return null;
  }

  return (
    <SubMenuTopBarContainer
      title={<H3Title title={t`Roles`} />}
      links={[
        {
          children: <Trans>Workspace</Trans>,
          href: getSettingsPath(SettingsPath.Workspace),
        },
        { children: <Trans>Roles</Trans> },
      ]}
    >
      <SettingsPageContainer>
        <SettingsRolesList />
      </SettingsPageContainer>
    </SubMenuTopBarContainer>
  );
};
