import {useState} from 'react';

import {errorMessages, successMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';
import {validatePassword} from '../../utils/validation';
import {ResultRender} from '../types';
import {ChangePasswordForm, ChangePasswordSettingsData} from './types';

export const useChangePasswordSettingsPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: {success: (message: string) => void; error: (message: string) => void},
): ResultRender<ChangePasswordSettingsData> => {
  const [value, setValue] = useState<ChangePasswordForm>({
    oldPassword: '',
    newPassword: '',
    repeatPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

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
      value,
      setValue,
      showPassword,
      setShowPassword,
      showNewPassword,
      setShowNewPassword,
      showRepeatPassword,
      setShowRepeatPassword,
    },
  };
};
