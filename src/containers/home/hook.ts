import {AppMiddleware, AppState} from '../../types/common';
import {ResultRender} from '../types';
import {HomeResultData} from './types';

export const useHomePage = (state: AppState, middleware: AppMiddleware): ResultRender<HomeResultData> => {
  return {
    type: 'render',
    data: {
      attributes: state.attributes || [],
      products: state.homeProducts || [],
      onRedirect: middleware.redirect,
    },
  };
};
