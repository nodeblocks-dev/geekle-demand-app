import {AppMiddleware, AppState} from '../../types/common';
import {ResultRender} from '../types';
import {MyPageResultData} from './types';

export const useMyPage = (state: AppState, middleware: AppMiddleware): ResultRender<MyPageResultData> => {
  return {
    type: 'render',
    data: {
      products: state.homeProducts || [],
      onRedirect: middleware.redirect,
    },
  };
};
