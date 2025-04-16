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
      return {displayModal: false, email: ''};
    }
    if (!privacyPolicy || !termsOfUse) {
      updateState('errors', [
        {
          code: 'TERMS_AND_PRIVACY_POLICY_REQUIRED',
          error: new Error(errorMessages.TERMS_AND_PRIVACY_POLICY_REQUIRED),
          message: errorMessages.TERMS_AND_PRIVACY_POLICY_REQUIRED,
        },
      ]);
      return {displayModal: false, email: ''};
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
      return {displayModal: false, email: ''};
    }
    updateState('errors', []);
    const result = await middleware.onActionSignUp({email, password, privacyPolicy: true, termsOfUse: true});

    if (result.ok) {
      return {displayModal: true, email: result.value.email || ''};
    }
    updateState('errors', [
      {
        code: 'SIGN_UP_FAILED',
        error: new Error(result.error.message),
        message: result.error.message,
      },
    ]);
    return {displayModal: false, email: ''};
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
