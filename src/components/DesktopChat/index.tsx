import './styles.css';

import {DesktopChat, MobileConversationList} from '@nodeblocks/frontend-chat-block';
import React from 'react';

import {routes} from '../../routes';
import {Message, Topic} from '../../types/common';
import {messageFormatter, topicFormatter} from '../../utils/chatFormatter';
import {getAvatarColor} from '../../utils/common';
import {EmptyState} from './blocks';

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
  username: string;
  onCommentInputChange: (value: string) => void;
  commentInputError: string;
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
  username,
  onCommentInputChange,
  commentInputError,
}: DesktopChatPageProps) => {
  const handleSendMessage = async (message: string) => {
    await onSendMessage(message);
  };

  const formattedMessages = messageFormatter(messages, username, selectedTopic);
  const formattedTopics = topicFormatter(topics, messages, selectedTopic);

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
          messages={formattedMessages}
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
          topics={formattedTopics}
          onInputChange={onCommentInputChange}
          commentSubmitButton={{
            isDisabled: !!commentInputError,
          }}
          commentInput={{
            errorText: commentInputError,
          }}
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
          topics={formattedTopics}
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
        {!formattedTopics.length && <EmptyState />}
      </div>
    </React.Fragment>
  );
};
