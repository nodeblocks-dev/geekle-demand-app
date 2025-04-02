export type ResetPasswordRequestResultData = {
  onResetPassword: (email: string) => Promise<void>;
};
