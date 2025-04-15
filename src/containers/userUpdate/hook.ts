import {AppMiddleware} from '../../types/common';
import {ResultRender} from '../types';
import {UserUpdateResultData} from './types';

export const useUserUpdatePage = (middleware: AppMiddleware): ResultRender<UserUpdateResultData> => {
  return {
    type: 'render',
    data: {
      onRedirect: middleware.redirect,
    },
  };
};
