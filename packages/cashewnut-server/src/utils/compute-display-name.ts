import { isDefined } from 'cashewnut-shared/utils';
import { type FullNameMetadata } from 'cashewnut-shared/types';

export const computeDisplayName = (
  name: FullNameMetadata | null | undefined,
) => {
  if (!name) {
    return '';
  }

  return Object.values(name).filter(isDefined).join(' ');
};
