import {errorMessages, successMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types';
import {getErrorMessage} from '../../utils/common';
import {ResultRender} from '../types';
import {ChangePasswordSettingsResultData} from './types';

export const useChangePasswordSettingsPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: {success: (message: string) => void; error: (message: string) => void},
): ResultRender<ChangePasswordSettingsResultData> => {
  //todo: add on success message handler
  const onSubmit = async (password: string, newPassword: string, repeatPassword: string) => {
    if (!state.loggedInUser?.id) {
      toast.error(errorMessages.COMMON_ERROR);
      return;
    }
    if (newPassword !== repeatPassword) {
      toast.error(errorMessages.PASSWORD_NOT_MATCH);
      return;
    }
    const res = await middleware.onChangePassword({
      newPassword,
      password,
      id: state.loggedInUser?.id,
    });
    if (res) {
      toast.success(successMessages.PASSWORD_CHANGED);
      middleware.redirect(routes.settings);
    } else {
      toast.error(getErrorMessage(state.errors));
    }
  };

  return {
    type: 'render',
    data: {
      onSubmit,
    },
  };
};
