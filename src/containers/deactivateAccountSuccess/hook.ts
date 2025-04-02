import {routes} from '../../routes';
import {AppMiddleware} from '../../types';
import {ResultRender} from '../types';
import {DeactivateAccountSuccessResultData} from './types';

export const useDeactivateAccountSuccessPage = (
  middleware: AppMiddleware,
): ResultRender<DeactivateAccountSuccessResultData> => {
  const onRedirect = () => {
    middleware.redirect(routes.login);
  };

  return {
    type: 'render',
    data: {
      onRedirect,
    },
  };
};
