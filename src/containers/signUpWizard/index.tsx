import {SignupWizard} from '../../pages/SignupWizard';
import {AppMiddleware, AppState} from '../../types/common';
import {useSignUpWizardPage} from './hook';

export const SignUpWizardPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: {success: (message: string) => void; error: (message: string) => void},
) => {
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
