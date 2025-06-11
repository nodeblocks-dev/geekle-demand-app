export type LoginResultData = {
  error: string;
  isLoading: boolean;
  onLogin: (email: string, password: string) => Promise<void>;
  intendedUrl?: string;
  onRedirect: (url: string) => void;
  data: LoginFormData;
  errors: LoginFormData;
  isSubmitDisabled: boolean;
  onInputChange: (value: string, name?: string) => void;
  showPassword: boolean;
  onShowPasswordClick: () => void;
  onInputBlur: (value: string, name: string) => void;
};

export type LoginFormData = {
  email: string;
  password: string;
};
