export type ResetPasswordSubmitResultData = {
  onSubmitResetPassword: (password: string, repeatPassword: string) => Promise<void>;
};
