import {SignUpPage as SignUpBasePage} from '../../components/Signup';
import {AppMiddleware, AppState, UpdateState} from '../../types/common';
import {useSignUpPage} from './hook';

export type SignUpPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
};

export const SignUpPage = ({state, middleware, updateState}: SignUpPageProps) => {
  const {data} = useSignUpPage(state, middleware, updateState);

  return <SignUpBasePage {...data} />;
};
