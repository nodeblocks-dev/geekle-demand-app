import {ChatPage} from '../../pages/ChatPage';
import {AppState} from '../../types';
import {useTopicsListPage} from './hook';

export const TopicsListPage = (state: AppState) => {
  const {
    data: {topics},
  } = useTopicsListPage(state);

  return <ChatPage topics={topics} />;
};
