import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';

export const allowRequestsToCashewnutIconsState = createAtomState<boolean>({
  key: 'allowRequestsToCashewnutIcons',
  defaultValue: true,
});
