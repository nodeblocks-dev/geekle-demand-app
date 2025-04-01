import {AppMiddleware, AppState} from '../../types';
import {ResultRender} from '../types';
import {UserSettingsResultData} from './types';

export const useUserSettingsPage = (
  state: AppState,
  middleware: AppMiddleware,
): ResultRender<UserSettingsResultData> => {
  return {
    type: 'render',
    data: {
      onRedirect: middleware.redirect,
      email: state.loggedInUser?.email || '-',
    },
  };
};
