import {FocusEventHandler} from 'react';

export type ChangeEmailSettingsResultData = {
  onSubmit: (email: string) => Promise<void>;
  email: string;
  newEmail: string;
  emailError: string;
  onChange: (value: string, name?: string) => void;
  isSubmitDisabled: boolean;
  onInputBlur: FocusEventHandler<HTMLInputElement>;
};
