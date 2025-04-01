export type ChangeEmailSettingsResultData = {
  onSubmit: (email: string) => Promise<void>;
  email: string;
};
