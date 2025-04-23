import {errorMessages, successMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';
import {validatePassword} from '../../utils/validation/common';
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

    if (!password) {
      toast.error(errorMessages.PASSWORD_INVALID);
      return;
    }

    const {isValid: isValidNew, errorMessage: errorMessageNew} = validatePassword(newPassword, repeatPassword);
    if (!isValidNew) {
      toast.error(errorMessageNew || errorMessages.PASSWORD_INVALID);
      return;
    }

    const res = await middleware.onChangePassword({
      newPassword,
      password,
      id: state.loggedInUser?.id,
    });
    if (res.ok) {
      toast.success(successMessages.PASSWORD_CHANGED);
      middleware.redirect(routes.settings);
    } else {
      toast.error(errorMessages.ERROR_PASSWORD_CHANGE);
    }
  };

  return {
    type: 'render',
    data: {
      onSubmit,
    },
  };
};
