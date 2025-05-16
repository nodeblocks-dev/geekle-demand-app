import {routes} from '../../routes';
import {AppMiddleware} from '../../types/common';
import {ResultRender} from '../types';
import {ResetPasswordSuccessResultData} from './types';

export const useResetPasswordSuccessPage = (
  middleware: AppMiddleware,
): ResultRender<ResetPasswordSuccessResultData> => {
  const onRedirect = () => {
    middleware.redirect(routes.positions);
  };

  return {
    type: 'render',
    data: {
      onRedirect,
    },
  };
};
