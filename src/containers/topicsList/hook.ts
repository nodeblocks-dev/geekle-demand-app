import {AppState} from '../../types';
import {ResultRender} from '../types';
import {TopicsListResultData} from './types';

export const useTopicsListPage = (state: AppState): ResultRender<TopicsListResultData> => {
  return {
    type: 'render',
    data: {
      topics: state.topics || [],
    },
  };
};
