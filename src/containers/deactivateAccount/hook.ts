import {AppMiddleware} from '../../types/common';
import {ResultRender} from '../types';
import {DeactivateAccountResultData} from './types';

export const useDeactivateAccountPage = (middleware: AppMiddleware): ResultRender<DeactivateAccountResultData> => {
  const onSubmit = async () => {
    await middleware.onDeactivateAccount();
  };

  return {
    type: 'render',
    data: {
      onSubmit,
    },
  };
};
