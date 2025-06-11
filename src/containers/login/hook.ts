import {useState} from 'react';

import {routes} from '../../routes';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {validateEmailOnBlur, validateEmailOnChange, validateLoginPassword} from '../../utils/validation';
import {ResultRender} from '../types';
import {LoginFormData, LoginResultData} from './types';

export const useLoginPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: Toast,
): ResultRender<LoginResultData> => {
  const [data, setData] = useState<LoginFormData>({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState<LoginFormData>({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);

  const isSubmitDisabled =
    Object.values(data).some(value => value === '') || Object.values(errors).some(value => value !== '');

  const onLogin = async (email: string, password: string) => {
    const result = await middleware.onActionLogin({email, password});
    if (result?.ok) {
      middleware.onSuccessLogin(state.intendedUrl || routes.page);
      return;
    }
    //todo: fix types
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    if (result?.error?.response?.data?.innerError?.code === 'user_is_locked') {
      middleware.redirect(routes.errorPage('blocked'));
      return;
    } else {
      // @ts-expect-error todo: fix backend types
      const {code, message} = result.error.response.data;
      toast.error(getErrorMessage([{code, message}]));
    }
  };

  const validateInput = (value: string, name: string) => {
    let errorMessage = '';

    if (name === 'email') {
      const validationResult = validateEmailOnChange(value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errorMessage || '';
      }
    }

    if (name === 'password') {
      const validationResult = validateLoginPassword(value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errorMessage || '';
      }
    }

    return errorMessage;
  };

  const onInputChange = (value: string, name?: string) => {
    if (name) {
      setData({...data, [name]: value});
      const errorMessage = validateInput(value, name);
      setErrors({...errors, [name]: errorMessage});
    }
  };

  const validateInputOnBlur = (value: string, name: string) => {
    let errorMessage = '';

    if (name === 'email') {
      const validationResult = validateEmailOnBlur(value);
      if (!validationResult.isValid) {
        errorMessage = validationResult.errorMessage || '';
      }
    }

    return errorMessage;
  };

  const onInputBlur = (value: string, name: string) => {
    const errorMessage = validateInputOnBlur(value, name);
    setErrors({...errors, [name]: errorMessage});
  };

  return {
    type: 'render',
    data: {
      onLogin,
      error: getErrorMessage(state.errors),
      isLoading: state.isLoading,
      intendedUrl: state.intendedUrl,
      onRedirect: middleware.redirect,
      data,
      errors,
      isSubmitDisabled,
      onInputChange,
      showPassword,
      onShowPasswordClick: () => setShowPassword(!showPassword),
      onInputBlur,
    },
  };
};
