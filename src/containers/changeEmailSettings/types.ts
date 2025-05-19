export type ChangeEmailSettingsResultData = {
  onSubmit: (email: string) => Promise<void>;
  email: string;
  newEmail: string;
  emailError: string;
  onChange: (value: string, name?: string) => void;
  isSubmitDisabled: boolean;
};
