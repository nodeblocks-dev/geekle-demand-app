import {useEffect, useState} from 'react';

import {AppMiddleware, AppState, Message} from '../../types/common';
import {ResultRender} from '../types';
import {TopicsPageResultData} from './types';

export const useMessagesPage = (state: AppState, middleware: AppMiddleware): ResultRender<TopicsPageResultData> => {
  const topicId = state.topicId || '';

  const selectedTopic = state.topics.find(topic => topic.id === topicId);

  const [isLoading, setIsLoading] = useState({
    topics: false,
    messages: false,
  });

  const onActionToggleMenu = () => {
    middleware.onActionToggleMenu(!state.isMenuOpen);
  };

  const onSendMessage = async (message: string) => {
    if (!state.sessionState?.userId || !topicId) {
      return;
    }
    await middleware.onSendMessage(state.sessionState?.userId, topicId, message);
  };

  const onRedirect = (url: string) => {
    // todo: fix backedn redirect logic to be able to use native redirect
    // middleware.redirect(url);
    window.location.href = url;
  };

  const onLoadMoreMessages = async () => {
    if (!state.pagination?.messages?.nextToken || isLoading.messages || !topicId) return;
    setIsLoading(prev => ({...prev, messages: true}));
    await middleware.onGetMoreMessages(
      topicId,
      [{asc: 'DESC', field: 'createdAt'}],
      state.pagination?.messages?.nextToken,
      state.pageSize?.topicMessagesList,
    );
    setIsLoading(prev => ({...prev, messages: false}));
  };

  const onLoadMoreTopics = async () => {
    if (!state.pagination?.topics?.nextToken || isLoading.topics || !state.sessionState?.tenantId) return;
    setIsLoading(prev => ({...prev, topics: true}));
    await middleware.onGetMoreTopics(
      state.sessionState?.tenantId,
      [
        {field: 'lastMessageAt', asc: 'DESC'},
        {field: 'createdAt', asc: 'DESC'},
      ],
      state.pagination?.topics?.nextToken,
      state.pageSize?.topicsList,
    );
    setIsLoading(prev => ({...prev, topics: false}));
  };

  useEffect(() => {
    const updateMessages = (message: Message) => {
      middleware.appendMessagesToState(message, 'prepend');
    };

    const subscribe = async () => {
      if (!state?.sessionState?.userId) return;
      await middleware.onSocketSubscribeToUserId(state?.sessionState?.userId, console.log, updateMessages);
    };

    const unsubscribe = async () => {
      if (!state?.sessionState?.userId) return;
      await middleware.onSocketUnSubscribeToUserId(state?.sessionState?.userId);
    };

    subscribe();

    return () => {
      unsubscribe();
    };
  }, [middleware, state?.sessionState?.userId]);

  useEffect(() => {
    const readMessages = async () => {
      if (!selectedTopic?.lastMessage?.id || !state.sessionState?.userId) return;
      await middleware.onUpdateMessageReadStatus({
        messageId: selectedTopic?.lastMessage?.id,
        userId: state.sessionState?.userId,
      });
    };

    readMessages();
  }, [middleware, selectedTopic, state.sessionState?.userId]);

  return {
    type: 'render',
    data: {
      messages: [...state.messages].reverse(),
      topics: state.topics,
      isMenuOpen: state.isMenuOpen,
      onMenuOpen: onActionToggleMenu,
      onSendMessage,
      selectedTopic,
      onRedirect,
      onLoadMoreMessages,
      onLoadMoreTopics,
      isLoading,
    },
  };
};
