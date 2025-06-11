import {SigninPage} from '../../components/Signin';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {useLoginPage} from './hook';

export type LoginPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
};

export const LoginPage = ({state, middleware, toast}: LoginPageProps) => {
  const {
    data: {
      error,
      isLoading,
      onLogin,
      intendedUrl,
      onRedirect,
      data,
      errors,
      isSubmitDisabled,
      onInputChange,
      showPassword,
      onShowPasswordClick,
      onInputBlur,
    },
  } = useLoginPage(state, middleware, toast);

  return (
    <SigninPage
      error={error}
      isLoading={isLoading}
      onLogin={onLogin}
      intendedUrl={intendedUrl}
      onRedirect={onRedirect}
      data={data}
      errors={errors}
      isSubmitDisabled={isSubmitDisabled}
      onInputChange={onInputChange}
      showPassword={showPassword}
      onShowPasswordClick={onShowPasswordClick}
      onInputBlur={onInputBlur}
    />
  );
};
