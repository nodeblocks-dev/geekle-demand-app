import './styles.css';

import {DesktopChat, MobileConversationList} from '@nodeblocks/frontend-chat-block';
import React from 'react';

import {fallbackIcon} from '../../constants';
import {routes} from '../../routes';
import {Message, Topic} from '../../types/common';
import {getAvatarColor} from '../../utils/common';

export type DesktopChatPageProps = {
  messages: Message[];
  topics: Topic[];
  onSendMessage: (message: string) => Promise<void>;
  selectedTopic?: Topic;
  onRedirect: (url: string) => void;
  onLoadMoreMessages: () => Promise<void>;
  onLoadMoreTopics: () => Promise<void>;
  isLoading: {
    topics: boolean;
    messages: boolean;
  };
};

export const DesktopChatPage = ({
  messages,
  topics,
  onSendMessage,
  selectedTopic,
  onRedirect,
  onLoadMoreMessages,
  onLoadMoreTopics,
  isLoading,
}: DesktopChatPageProps) => {
  const handleSendMessage = async (message: string) => {
    await onSendMessage(message);
  };

  return (
    <React.Fragment>
      <div className="chat-block-container-desktop">
        <DesktopChat
          chatView={{
            heading: {
              avatar: {
                avatarColor: getAvatarColor(selectedTopic?.id || ''),
                avatarSize: 'medium',
              },
              buttonHref: routes.organizationById(selectedTopic?.customFields?.organization_id || ''),
            },
            isLoading: isLoading.messages,
            onScrollTop: onLoadMoreMessages,
          }}
          onMessage={handleSendMessage}
          messages={messages?.map(message => ({
            ...message,
            avatarColor: getAvatarColor(message?.topicId),
            avatarUrl: message?.organizationId ? fallbackIcon : undefined,
            isOwnMessage: !message?.organizationId,
          }))}
          labels={{
            chatViewHeadingButtonText: '応募詳細',
            chatViewHeadingText: selectedTopic?.name || '-',
            noTopicsEmptyStateText: 'メッセージがありません',
            pageTitleText: 'メッセージ',
            selectTopicText: '読むアイテムを選択してください',
          }}
          selectedTopicId={selectedTopic?.id}
          onNavigate={onRedirect}
          placeholders={{
            commentInput: 'メッセージを入力',
          }}
          topicsList={{
            isLoading: isLoading.topics,
            onScrollBottom: onLoadMoreTopics,
          }}
          topics={topics?.map(topic => ({
            id: topic.id || '',
            title: topic?.name || '-',
            avatar: {
              avatarColor: getAvatarColor(topic?.id || ''),
              avatarSize: 'medium',
            },
            href: routes.topicMessagesDesktop(topic.id),
            dateTime: new Date(topic?.lastMessage?.createdAt || topic?.createdAt || '').toLocaleString() || '-',
            content: selectedTopic?.id === topic.id ? messages?.[0]?.content : topic?.lastMessage?.content,
            unreadCount: selectedTopic?.id === topic.id ? 0 : topic?.unreadCount || 0,
          }))}
        />
      </div>
      <div className="chat-block-container-mobile">
        <MobileConversationList
          labels={{
            emptyState: 'メッセージがありません',
            heading: 'メッセージ',
          }}
          isLoading={isLoading.topics}
          onScrollBottom={onLoadMoreTopics}
          onNavigate={onRedirect}
          placeholders={{
            search: 'メッセージを検索',
          }}
          search={{
            defaultValue: '',
            onChange: () => {},
          }}
          topics={topics?.map(topic => ({
            id: topic.id || '',
            title: topic?.name || '-',
            avatar: {
              avatarColor: getAvatarColor(topic?.id || ''),
              avatarSize: 'medium',
            },
            href: routes.topicMessagesMobile(topic.id),
            dateTime: new Date(topic?.lastMessage?.createdAt || topic?.createdAt || '').toLocaleString() || '-',
            content: selectedTopic?.id === topic.id ? messages?.[0]?.content : topic?.lastMessage?.content,
            unreadCount: selectedTopic?.id === topic.id ? 0 : topic?.unreadCount || 0,
          }))}
        >
          {({defaultBlocks}) => {
            return {
              blocks: {
                ...defaultBlocks,
                ChatSearchInput: () => null,
              },
            };
          }}
        </MobileConversationList>
      </div>
    </React.Fragment>
  );
};
