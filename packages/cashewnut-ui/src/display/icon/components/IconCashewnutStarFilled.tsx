import { useContext } from 'react';

import IconCashewnutStarFilledRaw from '@assets/icons/cashewnut-star-filled.svg?react';
import { type IconComponentProps } from '@ui/display/icon/types/IconComponent';
import { ThemeContext } from '@ui/theme-constants';

type IconCashewnutStarFilledProps = Pick<IconComponentProps, 'size' | 'stroke'>;

export const IconCashewnutStarFilled = (props: IconCashewnutStarFilledProps) => {
  const { theme } = useContext(ThemeContext);
  const size = props.size ?? 24;
  const stroke = props.stroke ?? theme.icon.stroke.md;

  return (
    <IconCashewnutStarFilledRaw height={size} width={size} strokeWidth={stroke} />
  );
};
