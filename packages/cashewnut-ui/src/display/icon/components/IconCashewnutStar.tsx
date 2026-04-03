import { useContext } from 'react';

import IconCashewnutStarRaw from '@assets/icons/cashewnut-star.svg?react';
import { type IconComponentProps } from '@ui/display/icon/types/IconComponent';
import { ThemeContext } from '@ui/theme-constants';

type IconCashewnutStarProps = Pick<IconComponentProps, 'size' | 'stroke'>;

export const IconCashewnutStar = (props: IconCashewnutStarProps) => {
  const { theme } = useContext(ThemeContext);
  const size = props.size ?? 24;
  const stroke = props.stroke ?? theme.icon.stroke.md;

  return <IconCashewnutStarRaw height={size} width={size} strokeWidth={stroke} />;
};
