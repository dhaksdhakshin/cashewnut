import { styled } from '@linaria/react';
import { Card } from 'cashewnut-ui/layout';
import { themeCssVariables } from 'cashewnut-ui/theme-constants';

const StyledListContainer = styled.div`
  > * {
    & > :not(:last-child) {
      border-bottom: 1px solid ${themeCssVariables.border.color.light};
    }
    overflow: auto;
    width: calc(100% - 2px);
  }
`;

export const ActivityList = ({ children }: React.PropsWithChildren) => {
  return (
    <StyledListContainer>
      <Card>{children}</Card>
    </StyledListContainer>
  );
};
