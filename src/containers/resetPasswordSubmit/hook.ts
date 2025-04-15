import {errorMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {PasswordValidator} from '../../utils/validation/passwordValidator';
import {ResultRender} from '../types';
import {ResetPasswordSubmitResultData} from './types';

export const useResetPasswordSubmitPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: {error: (message: string) => void},
): ResultRender<ResetPasswordSubmitResultData> => {
  const onSubmitResetPassword = async (password: string, repeatPassword: string) => {
    if (!password || !repeatPassword) {
      toast.error(errorMessages.ALL_FIELDS_REQUIRED);
      return;
    }

    const passwordValidationResult = new PasswordValidator(repeatPassword).validate(password);
    if (!passwordValidationResult.isValid) {
      toast.error(passwordValidationResult.errors[0]);
      return;
    }

    const res = await middleware.onResetPasswordSubmit({
      password,
      token: state.resetPasswordToken,
    });
    if (res) {
      middleware.redirect(routes.resetPasswordSuccess);
    } else {
      toast.error(getErrorMessage(state.errors));
    }
  };

  return {
    type: 'render',
    data: {
      onSubmitResetPassword,
    },
  };
};
