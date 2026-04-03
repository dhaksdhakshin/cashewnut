import { Tag } from 'cashewnut-ui/components';

import { useDealHealth } from '@/object-record/record-board/record-board-card/hooks/useDealHealth';

type DealHealthTagProps = {
  updatedAt: string | Date | undefined;
};

export const DealHealthTag = ({ updatedAt }: DealHealthTagProps) => {
  const dealHealth = useDealHealth(updatedAt);

  if (!dealHealth) {
    return null;
  }

  return (
    <Tag
      color={dealHealth.color}
      text={dealHealth.label}
      Icon={dealHealth.Icon}
      preventShrink
    />
  );
};
