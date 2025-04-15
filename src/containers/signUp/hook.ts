import {errorMessages} from '../../constants';
import {AppMiddleware, AppState, UpdateState} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {PasswordValidator} from '../../utils/validation/passwordValidator';
import {ResultRender} from '../types';
import {SignUpResultData} from './types';

export const useSignUpPage = (
  state: AppState,
  middleware: AppMiddleware,
  updateState: UpdateState,
): ResultRender<SignUpResultData> => {
  const onSignUp = async (email: string, password: string, termsOfUse: boolean, privacyPolicy: boolean) => {
    if (!email || !password) {
      updateState('errors', [
        {
          code: 'ALL_FIELDS_REQUIRED',
          error: new Error(errorMessages.ALL_FIELDS_REQUIRED),
          message: errorMessages.ALL_FIELDS_REQUIRED,
        },
      ]);
      return false;
    }
    if (!privacyPolicy || !termsOfUse) {
      updateState('errors', [
        {
          code: 'TERMS_AND_PRIVACY_POLICY_REQUIRED',
          error: new Error(errorMessages.TERMS_AND_PRIVACY_POLICY_REQUIRED),
          message: errorMessages.TERMS_AND_PRIVACY_POLICY_REQUIRED,
        },
      ]);
      return false;
    }
    const passwordValidationResult = new PasswordValidator().validate(password);
    if (!passwordValidationResult.isValid) {
      updateState('errors', [
        {
          code: 'PASSWORD_INVALID',
          error: new Error(passwordValidationResult.errors[0]),
          message: passwordValidationResult.errors[0],
        },
      ]);
      return false;
    }
    updateState('errors', []);
    await middleware.onActionSignUp({email, password, privacyPolicy: true, termsOfUse: true});
    return true;
  };

  return {
    type: 'render',
    data: {
      onSignUp,
      error: getErrorMessage(state.errors),
      onRedirect: middleware.redirect,
    },
  };
};
