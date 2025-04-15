export type SignUpResultData = {
  error: string;
  onSignUp: (
    email: string,
    password: string,
    termsOfUse: boolean,
    privacyPolicy: boolean,
  ) => Promise<{displayModal: boolean; email: string}>;
  onRedirect: (url: string) => void;
};
