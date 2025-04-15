import {SettingsChangeEmailPage} from '../../pages/SettingsChangeEmailPage';
import {AppMiddleware, AppState} from '../../types/common';
import {useChangeEmailSettingsPage} from './hook';

export const ChangeEmailSettingsPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: {success: (message: string) => void; error: (message: string) => void},
) => {
  const {
    data: {onSubmit, email},
  } = useChangeEmailSettingsPage(state, middleware, toast);

  return <SettingsChangeEmailPage email={email} onSubmit={onSubmit} />;
};
