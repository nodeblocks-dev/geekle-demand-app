import {SigninPage} from '../../pages/Signin';
import {AppMiddleware, AppState} from '../../types/common';
import {useLoginPage} from './hook';

export const LoginPage = (state: AppState, middleware: AppMiddleware) => {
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
