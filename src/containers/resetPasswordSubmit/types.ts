export type ResetPasswordSubmitResultData = {
  onSubmitResetPassword: (password: string, repeatPassword: string) => Promise<void>;
  errors: {
    password: string;
    confirmPassword: string;
  };
  isSubmitDisabled: boolean;
  onInputChange: (name: keyof ResetPasswordSubmitData) => (value: string) => void;
};

export type ResetPasswordSubmitData = {
  password: string;
  confirmPassword: string;
};
