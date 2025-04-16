import React from 'react';

import {DesktopChatPage} from '../../components/DesktopChat';
import {MobileChatPage} from '../../components/MobileChat';
import {routes} from '../../routes';
import {AppMiddleware, AppState, UpdateState} from '../../types/common';
import {useMessagesPage} from './hook';

export type MessagesPageContainerProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
};

export const TopicsPageContainer: React.FC<MessagesPageContainerProps> = ({state, middleware}) => {
  const messagesPage = useMessagesPage(state, middleware);

  if (messagesPage.type === 'render') {
    return (
      <DesktopChatPage
        messages={messagesPage.data.messages}
        topics={messagesPage.data.topics}
        onSendMessage={messagesPage.data.onSendMessage}
        selectedTopic={messagesPage.data.selectedTopic}
        onRedirect={messagesPage.data.onRedirect}
        onLoadMoreMessages={messagesPage.data.onLoadMoreMessages}
        onLoadMoreTopics={messagesPage.data.onLoadMoreTopics}
        isLoading={messagesPage.data.isLoading}
      />
    );
  }
  middleware.redirect(routes.page);
  return null;
};

export const MessagesPageContainer: React.FC<MessagesPageContainerProps> = ({state, middleware}) => {
  const messagesPage = useMessagesPage(state, middleware);

  if (messagesPage.type === 'render') {
    return (
      <MobileChatPage
        messages={messagesPage.data.messages}
        onSendMessage={messagesPage.data.onSendMessage}
        onRedirect={messagesPage.data.onRedirect}
        onLoadMoreMessages={messagesPage.data.onLoadMoreMessages}
        onLoadMoreTopics={messagesPage.data.onLoadMoreTopics}
        isLoading={messagesPage.data.isLoading}
        topics={messagesPage.data.topics}
        selectedTopic={messagesPage.data.selectedTopic}
      />
    );
  }
  middleware.redirect(routes.page);
  return null;
};
