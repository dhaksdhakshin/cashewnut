import { type MessageThreadSubscriber } from '@/activities/emails/types/MessageThreadSubscriber';
import { CoreObjectNameSingular } from 'cashewnut-shared/types';
import { useCreateOneRecord } from '@/object-record/hooks/useCreateOneRecord';
import { type WorkspaceMember } from '@/workspace-member/types/WorkspaceMember';
import { IconPlus } from 'cashewnut-ui/display';
import { MenuItemAvatar } from 'cashewnut-ui/navigation';

export const MessageThreadSubscriberDropdownAddSubscriberMenuItem = ({
  workspaceMember,
}: {
  workspaceMember: WorkspaceMember;
}) => {
  const text = `${workspaceMember.name.firstName} ${workspaceMember.name.lastName}`;

  const { createOneRecord } = useCreateOneRecord<MessageThreadSubscriber>({
    objectNameSingular: CoreObjectNameSingular.MessageThreadSubscriber,
  });

  const handleAddButtonClick = () => {
    createOneRecord({
      workspaceMember,
    });
  };

  return (
    <MenuItemAvatar
      avatar={{
        placeholder: workspaceMember.name.firstName,
        avatarUrl: workspaceMember.avatarUrl,
        placeholderColorSeed: workspaceMember.id,
        size: 'md',
        type: 'rounded',
      }}
      text={text}
      iconButtons={[
        {
          Icon: IconPlus,
          onClick: handleAddButtonClick,
        },
      ]}
    />
  );
};
