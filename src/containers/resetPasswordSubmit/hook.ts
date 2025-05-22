import {useEffect, useState} from 'react';

import {errorMessages, validationErrors} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';
import {validatePassword} from '../../utils/validation';
import {ResultRender} from '../types';
import {ResetPasswordSubmitData, ResetPasswordSubmitResultData} from './types';

export const useResetPasswordSubmitPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: {error: (message: string) => void},
): ResultRender<ResetPasswordSubmitResultData> => {
  const searchParams = new URLSearchParams(window.location.search);
  const email = (searchParams.get('email') || '').replace(' ', '+');

  const [data, setData] = useState<ResetPasswordSubmitData>({
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<ResetPasswordSubmitData>({
    password: '',
    confirmPassword: '',
  });

  const expiredAt = Number(searchParams.get('expiredAt') || 0);
  const isValid = expiredAt > new Date().getTime();

  useEffect(() => {
    if (!isValid) {
      toast.error(errorMessages.LINK_EXPIRED);
      middleware.redirect(routes.login);
    }
  }, [isValid, middleware, toast]);

  const onSubmitResetPassword = async (password: string, repeatPassword: string) => {
    if (!password || !repeatPassword) {
      toast.error(validationErrors.PASSWORD_REQUIRED);
      return;
    }

    const validationResult = validatePassword(password, repeatPassword);
    if (!validationResult.isValid) {
      toast.error(validationResult.errorMessage ?? '');
      return;
    }

    const res = await middleware.onResetPasswordSubmit({
      password,
      token: state.resetPasswordToken,
    });

    if (res.ok) {
      await middleware.onActionLogin({email, password});
      middleware.onSuccessLogin(routes.resetPasswordSuccess);
    } else {
      toast.error(errorMessages.LINK_IS_INVALID);
    }
  };

  function validateInput(value: string, name?: string) {
    let errorMessage = '';

    if (name === 'password') {
      const validationResult = validatePassword(value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errorMessage || '';
      }
    }

    if (name === 'confirmPassword') {
      const validationResult = validatePassword(data.password, value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errorMessage || '';
      }
    }

    return errorMessage;
  }

  const onInputChange = (name: keyof ResetPasswordSubmitData) => (value: string) => {
    setData({...data, [name]: value});

    const errorMessage = validateInput(value, name);
    setErrors({...errors, [name]: errorMessage});
  };

  const hasEmptyFields = Object.values(data).some(value => value === '');
  const hasErrors = Object.values(errors).some(error => error !== '');

  const isSubmitDisabled = hasEmptyFields || hasErrors;

  return {
    type: 'render',
    data: {
      onSubmitResetPassword,
      onInputChange,
      errors,
      isSubmitDisabled,
    },
  };
};
