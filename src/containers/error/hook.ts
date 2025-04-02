import {ResultRender} from '../types';
import {ErrorPageResultData} from './type';

export const useErrorPage = (): ResultRender<ErrorPageResultData> => {
  const search = new URLSearchParams(window.location.search);
  const isBlocked = search.get('blocked') === 'true';

  return {
    type: 'render',
    data: {isBlocked},
  };
};
