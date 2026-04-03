import { styled } from '@linaria/react';

import { useLingui } from '@lingui/react/macro';
import { useContext } from 'react';
import { SettingsPath } from 'cashewnut-shared/types';
import { getSettingsPath } from 'cashewnut-shared/utils';
import { IconEye } from 'cashewnut-ui/display';
import { FloatingButton } from 'cashewnut-ui/input';

import DarkCoverImage from '@/settings/data-model/assets/cover-dark.png';
import LightCoverImage from '@/settings/data-model/assets/cover-light.png';
import { ThemeContext, themeCssVariables } from 'cashewnut-ui/theme-constants';

const StyledCoverImageContainer = styled.div`
  align-items: center;
  background-size: cover;
  border-radius: ${themeCssVariables.border.radius.md};
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  margin-bottom: ${themeCssVariables.spacing[8]};
  min-height: 153px;
  position: relative;
`;

const StyledButtonContainer = styled.div`
  padding-top: ${themeCssVariables.spacing[5]};
`;
export const SettingsObjectCoverImage = () => {
  const { colorScheme } = useContext(ThemeContext);

  const { t } = useLingui();
  return (
    <StyledCoverImageContainer
      style={{
        backgroundImage:
          colorScheme === 'light'
            ? `url('${LightCoverImage.toString()}')`
            : `url('${DarkCoverImage.toString()}')`,
      }}
    >
      <StyledButtonContainer>
        <FloatingButton
          Icon={IconEye}
          title={t`Visualize`}
          size="small"
          to={getSettingsPath(SettingsPath.ObjectOverview)}
        />
      </StyledButtonContainer>
    </StyledCoverImageContainer>
  );
};
