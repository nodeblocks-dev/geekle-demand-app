import {SignupWizard} from '../../components/SignupWizard';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {useSignUpWizardPage} from './hook';

export type SignUpWizardPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
};

export const SignUpWizardPage = ({state, middleware, toast}: SignUpWizardPageProps) => {
  const {data} = useSignUpWizardPage(state, middleware, toast);

  return <SignupWizard {...data} />;
};
