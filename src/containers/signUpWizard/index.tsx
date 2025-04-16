import {SignupWizard} from '../../components/SignupWizard';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {useSignUpWizardPage} from './hook';

export type SignUpWizardPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
};

export const SignUpWizardPage = ({state, middleware, toast}: SignUpWizardPageProps) => {
  const {
    data: {onUpdate, onRedirect, categories, attributes, user, page, isUpdate},
  } = useSignUpWizardPage(state, middleware, toast);

  return (
    <SignupWizard
      onRedirect={onRedirect}
      categories={categories}
      attributes={attributes}
      onUpdate={onUpdate}
      user={user}
      page={page}
      isUpdate={isUpdate}
    />
  );
};
