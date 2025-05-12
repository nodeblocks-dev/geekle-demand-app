import {Dispatch, SetStateAction} from 'react';

export type ChangePasswordSettingsData = {
  onSubmit: (password: string, newPassword: string, repeatPassword: string) => Promise<void>;
  value: ChangePasswordForm;
  setValue: Dispatch<SetStateAction<ChangePasswordForm>>;
  showPassword: boolean;
  setShowPassword: Dispatch<SetStateAction<boolean>>;
  showNewPassword: boolean;
  setShowNewPassword: Dispatch<SetStateAction<boolean>>;
  showRepeatPassword: boolean;
  setShowRepeatPassword: Dispatch<SetStateAction<boolean>>;
};

export type ChangePasswordForm = {
  oldPassword: string;
  newPassword: string;
  repeatPassword: string;
};
