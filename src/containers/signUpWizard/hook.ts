import {successMessages} from '../../constants';
import {AppMiddleware, AppState} from '../../types/common';
import {UpdateUser} from '../../types/user';
import {getErrorMessage} from '../../utils/common';
import {ResultRender} from '../types';
import {SignUpWizardResultData} from './types';

export const useSignUpWizardPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: {success: (message: string) => void; error: (message: string) => void},
): ResultRender<SignUpWizardResultData> => {
  const page = state.signUpWizardPage as SignUpWizardResultData['page'];
  const search = new URLSearchParams(window.location.search);
  const isUpdate = search.get('update') === 'true';

  const onUpdate = async (values: UpdateUser) => {
    const isComplete = values.customFields?.is_signup_wizard_complete;
    const res = await middleware.onUpdateUser({
      ...values,
      customFields: {
        ...values.customFields,
        ...(page === 'salary' ? {is_signup_wizard_complete: true} : {}),
        //adapter `rest` all values, so it should be nullefied
        years_experience: {
          ...state?.categories?.reduce((acc, category) => {
            return {
              ...acc,
              [category.name]: null,
            };
          }, {}),
          ...values.customFields?.years_experience,
        },
      } satisfies UpdateUser['customFields'],
    });
    if (res && page === 'salary' && !isComplete) {
      toast.success(successMessages.SIGNUP_WIZARD_SUCCESS);
    }
    if (!res) {
      toast.error(getErrorMessage(state.errors));
      return false;
    }
    return true;
  };

  return {
    type: 'render',
    data: {
      page,
      isUpdate,
      onUpdate,
      onRedirect: middleware.redirect,
      categories: state.categories || [],
      attributes: state.attributes || [],
      user: state.loggedInUser || undefined,
    },
  };
};
