export type SignUpResultData = {
  error: string;
  onSignUp: (email: string, password: string, termsOfUse: boolean, privacyPolicy: boolean) => Promise<boolean>;
  onRedirect: (url: string) => void;
};
