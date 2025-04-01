export type ChangePasswordSettingsResultData = {
  onSubmit: (password: string, newPassword: string, repeatPassword: string) => Promise<void>;
};
