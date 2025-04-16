import {SignUpPage as SignUpBasePage} from '../../components/Signup';
import {AppMiddleware, AppState, UpdateState} from '../../types/common';
import {useSignUpPage} from './hook';

export type SignUpPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
};

export const SignUpPage = ({state, middleware, updateState}: SignUpPageProps) => {
  const {
    data: {error, onSignUp, onRedirect},
  } = useSignUpPage(state, middleware, updateState);

  return <SignUpBasePage error={error} onRedirect={onRedirect} onSignUp={onSignUp} />;
};
