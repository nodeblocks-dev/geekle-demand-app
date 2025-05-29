import {useState} from 'react';

import {errorMessages, validationErrors} from '../../constants';
import {AppMiddleware, Toast, UpdateState} from '../../types/common';
import {validateEmail, validatePassword, ValidationResult} from '../../utils/validation';
import {ResultRender} from '../types';
import {SignUpData, SignUpFormData} from './types';

const validateMap: Record<keyof SignUpData['errors'], (value: string) => ValidationResult> = {
  email: validateEmail,
  password: validatePassword,
};

export const useSignUpPage = (
  middleware: AppMiddleware,
  updateState: UpdateState,
  toast: Toast,
): ResultRender<SignUpData> => {
  const [data, setData] = useState<SignUpFormData>({
    email: '',
    password: '',
    agreesPrivacyPolicy: false,
    agreesUserAgreement: false,
  });
  const [errors, setErrors] = useState<SignUpData['errors']>({
    email: '',
    password: '',
  });

  const onSignUp = async (email: string, password: string, termsOfUse: boolean, privacyPolicy: boolean) => {
    if (!email || !password) {
      updateState('errors', [
        {
          code: 'ALL_FIELDS_REQUIRED',
          error: new Error(validationErrors.ALL_FIELDS_REQUIRED),
          message: validationErrors.ALL_FIELDS_REQUIRED,
        },
      ]);
      return false;
    }
    if (!privacyPolicy || !termsOfUse) {
      updateState('errors', [
        {
          code: 'TERMS_AND_PRIVACY_POLICY_REQUIRED',
          error: new Error(validationErrors.TERMS_AND_PRIVACY_POLICY_REQUIRED),
          message: validationErrors.TERMS_AND_PRIVACY_POLICY_REQUIRED,
        },
      ]);
      return false;
    }
    const validationResult = validatePassword(password);
    if (!validationResult.isValid) {
      updateState('errors', [
        {
          code: 'PASSWORD_INVALID',
          error: new Error(validationResult.errorMessage ?? ''),
          message: validationResult.errorMessage ?? '',
        },
      ]);
      return false;
    }
    updateState('errors', []);
    const result = await middleware.onActionSignUp({email, password, privacyPolicy: true, termsOfUse: true});

    if (result.ok) {
      await middleware.onActionLogin({email, password});
      return true;
    }
    toast.error(errorMessages.SIGN_UP_FAILED);
    return false;
  };

  const onInputChange = (name: keyof SignUpData['errors']) => (value: string | boolean) => {
    setData({...data, [name]: value});

    const validationResult = validateMap[name](value as string);
    let errorMessage = '';
    if (!validationResult.isValid) {
      errorMessage = validationResult.errorMessage ?? '';
    }
    setErrors({...errors, [name]: errorMessage});
  };

  return {
    type: 'render',
    data: {
      onSignUp,
      errors,
      onRedirect: middleware.redirect,
      data,
      setData,
      onInputChange,
    },
  };
};
