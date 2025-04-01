import {SettingsChangePasswordPage} from '../../pages/SettingsChangePasswordPage';
import {AppMiddleware, AppState} from '../../types';
import {useChangePasswordSettingsPage} from './hook';

export const ChangePasswordSettingsPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: {success: (message: string) => void; error: (message: string) => void},
) => {
  const {
    data: {onSubmit},
  } = useChangePasswordSettingsPage(state, middleware, toast);

  return <SettingsChangePasswordPage onSubmit={onSubmit} />;
};
