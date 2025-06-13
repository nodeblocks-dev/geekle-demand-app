import {useState} from 'react';

import {successMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {validateEmailOnBlur, validateEmailOnChange} from '../../utils/validation';
import {ResultRender} from '../types';
import {ResetPasswordRequestResultData} from './types';

export const useResetPasswordRequestPage = (
  middleware: AppMiddleware,
  toast: {success: (message: string) => void; error: (message: string) => void},
): ResultRender<ResetPasswordRequestResultData> => {
  const onResetPassword = async (email: string) => {
    const res = await middleware.onRequestPasswordChange(email);
    if (res.ok) {
      toast.success(successMessages.PASSWORD_RESET_REQUESTED);
      middleware.redirect(routes.login);
    } else {
      // @ts-expect-error todo: change type
      toast.error(getErrorMessage([res.error.response.data]));
    }
  };

  const [data, setData] = useState<{email: string}>({email: ''});
  const [errors, setErrors] = useState<{email: string}>({email: ''});

  const validateInput = (value: string, name?: string) => {
    let errorMessage = '';

    if (name == 'email') {
      const validationResult = validateEmailOnChange(value);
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

  const isSubmitDisabled =
    Object.values(errors).some(error => error !== '') || Object.values(data).some(value => value === '');

  const onInputBlur = ({target: {name, value}}: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const errorMessage = validateInputOnBlur(value, name);
    setErrors({...errors, [name]: errorMessage});
  };

  return {
    type: 'render',
    data: {
      onResetPassword,
      data,
      errors,
      onInputChange,
      isSubmitDisabled,
      onInputBlur,
    },
  };
};
