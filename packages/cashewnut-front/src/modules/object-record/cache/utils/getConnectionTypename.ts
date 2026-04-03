import { getObjectTypename } from '@/object-record/cache/utils/getObjectTypename';
import { capitalize } from 'cashewnut-shared/utils';

export const getConnectionTypename = (objectNameSingular: string) => {
  return `${capitalize(getObjectTypename(objectNameSingular))}Connection`;
};
