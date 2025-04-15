import {successMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';
import {getErrorMessage} from '../../utils/common';
import {ResultRender} from '../types';
import {ChangeEmailSettingsResultData} from './types';

export const useChangeEmailSettingsPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: {success: (message: string) => void; error: (message: string) => void},
): ResultRender<ChangeEmailSettingsResultData> => {
  //todo: add on success message handler
  const onSubmit = async (email: string) => {
    const res = await middleware.onChangeEmail(email);
    if (res) {
      toast.success(successMessages.EMAIL_CHANGED_REQUESTED);
      middleware.redirect(routes.settings);
    } else {
      toast.error(getErrorMessage(state.errors));
    }
  };

  return {
    type: 'render',
    data: {
      onSubmit,
      email: state.loggedInUser?.email || '-',
    },
  };
};
