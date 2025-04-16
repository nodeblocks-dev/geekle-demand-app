import {SigninPage} from '../../components/Signin';
import {AppMiddleware, AppState} from '../../types/common';
import {useLoginPage} from './hook';

export type LoginPageProps = {
  state: AppState;
  middleware: AppMiddleware;
};

export const LoginPage = ({state, middleware}: LoginPageProps) => {
  const {
    data: {error, isLoading, onLogin, intendedUrl, onRedirect},
  } = useLoginPage(state, middleware);

  return (
    <SigninPage
      error={error}
      isLoading={isLoading}
      onLogin={onLogin}
      intendedUrl={intendedUrl}
      onRedirect={onRedirect}
    />
  );
};
