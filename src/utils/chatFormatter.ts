import {fallbackIcon} from '../constants';
import {routes} from '../routes';
import {Message, Topic} from '../types/common';
import {CustomOrganization} from '../types/organization';
import {getAvatarColor} from './common';

export const messageFormatter = (messages: Message[], username: string, selectedTopic?: Topic) => {
  return messages?.map(message => {
    const title = message?.organizationId
      ? // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-ignore
        `${selectedTopic?.owners?.[0]?.name} ${selectedTopic?.owners?.[0]?.customFields?.application_user_info?.contact_name}`
      : username;
    return {
      ...message,
      title: title,
      avatarColor: getAvatarColor(message?.topicId),
      avatarUrl: message?.organizationId
        ? (selectedTopic?.owners?.[0] as CustomOrganization)?.iconImageUri || fallbackIcon
        : undefined,
      isOwnMessage: !message?.organizationId,
    };
  });
};

export const topicFormatter = (topics: Topic[], messages: Message[], selectedTopic?: Topic) => {
  return topics?.map(topic => {
    let content =
      selectedTopic?.id === topic.id ? messages?.slice(-1)?.[0]?.content || '-' : topic?.lastMessage?.content || '-';
    if (content?.length > 150) {
      content = content?.slice(0, 150) + '...';
    }
    return {
      id: topic.id || '',
      title: topic?.name?.split('/')[1] || '-',
      avatar: {
        avatarColor: getAvatarColor(topic?.id || ''),
        avatarSize: 'medium' as const,
        avatarUrl: (topic?.owners?.[0] as CustomOrganization)?.iconImageUri || fallbackIcon,
      },
      //todo: fix this if needed
      href: window?.innerWidth > 1280 ? routes.topicMessagesDesktop(topic.id) : routes.topicMessagesMobile(topic.id),
      dateTime: new Date(topic?.lastMessage?.createdAt || topic?.createdAt || '').toLocaleString() || '-',
      content: content,
      unreadCount: selectedTopic?.id === topic.id ? 0 : topic?.unreadCount || 0,
    };
  });
};
