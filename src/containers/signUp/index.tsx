import {SignUpPage as SignUpBasePage} from '../../pages/Signup';
import {AppMiddleware, AppState, UpdateState} from '../../types/common';
import {useSignUpPage} from './hook';

export const SignUpPage = (state: AppState, middleware: AppMiddleware, updateState: UpdateState) => {
  const {
    data: {error, onSignUp, onRedirect},
  } = useSignUpPage(state, middleware, updateState);

  return <SignUpBasePage error={error} onRedirect={onRedirect} onSignUp={onSignUp} />;
};
