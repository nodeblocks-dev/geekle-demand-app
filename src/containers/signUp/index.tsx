import {SignUpPage as SignUpBasePage} from '../../components/Signup';
import {AppMiddleware, Toast, UpdateState} from '../../types/common';
import {useSignUpPage} from './hook';

export type SignUpPageProps = {
  middleware: AppMiddleware;
  updateState: UpdateState;
  toast: Toast;
};

export const SignUpPage = ({middleware, updateState, toast}: SignUpPageProps) => {
  const {data} = useSignUpPage(middleware, updateState, toast);

  return <SignUpBasePage {...data} />;
};
