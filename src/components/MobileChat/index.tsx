import './styles.css';

import {MobileConversationView} from '@nodeblocks/frontend-chat-block';

import {fallbackIcon} from '../../constants';
import {Message} from '../../types/common';
import {getAvatarColor} from '../../utils/common';

export type MobileChatPageProps = {
  messages: Message[];
  onSendMessage: (message: string) => Promise<void>;
  onRedirect: (url: string) => void;
  onLoadMoreMessages: () => Promise<void>;
  onLoadMoreTopics: () => Promise<void>;
  isLoading: {
    topics: boolean;
    messages: boolean;
  };
};

export const MobileChatPage = ({
  messages,
  onSendMessage,
  onRedirect,
  onLoadMoreMessages,
  isLoading,
}: MobileChatPageProps) => {
  const handleSendMessage = async (message: string) => {
    await onSendMessage(message);
  };

  return (
    <div className="chat-view-block-container">
      <MobileConversationView
        messages={messages?.map(message => ({
          ...message,
          avatarColor: getAvatarColor(message?.topicId),
          avatarUrl: message?.organizationId ? fallbackIcon : undefined,
          isOwnMessage: !message?.organizationId,
        }))}
        commentInput={{
          onSubmit: handleSendMessage,
          placeholder: 'メッセージを入力',
        }}
        isLoading={isLoading.messages}
        onNavigate={onRedirect}
        onScrollTop={onLoadMoreMessages}
      />
    </div>
  );
};
