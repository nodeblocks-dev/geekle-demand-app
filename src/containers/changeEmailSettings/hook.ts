import {useState} from 'react';

import {successMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {validateEmailOnBlur, validateEmailOnChange} from '../../utils/validation';
import {ResultRender} from '../types';
import {ChangeEmailSettingsResultData} from './types';

export const useChangeEmailSettingsPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: {success: (message: string) => void; error: (message: string) => void},
): ResultRender<ChangeEmailSettingsResultData> => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  //todo: add on success message handler
  const onSubmit = async (email: string) => {
    const res = await middleware.onChangeEmail(email);
    if (res.ok) {
      toast.success(successMessages.EMAIL_CHANGED_REQUESTED);
      middleware.redirect(routes.settings);
    } else {
      // @ts-expect-error fix backend type
      toast.error(getErrorMessage([res.error.response.data]));
    }
  };

  const onChange = (value: string) => {
    setEmail(value);

    setEmailError('');
    const validationResult = validateEmailOnChange(value);
    if (!validationResult.isValid) {
      setEmailError(validationResult.errorMessage || '');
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

  const isSubmitDisabled = !email || !!emailError;

  const onInputBlur = ({target: {name, value}}: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const errorMessage = validateInputOnBlur(value, name);
    setEmailError(errorMessage);
  };

  return {
    type: 'render',
    data: {
      onSubmit,
      email: state.loggedInUser?.email || '-',
      newEmail: email,
      emailError,
      onChange,
      isSubmitDisabled,
      onInputBlur,
    },
  };
};
