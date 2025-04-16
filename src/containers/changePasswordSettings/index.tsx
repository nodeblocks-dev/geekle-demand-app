import {SettingsChangePasswordPage} from '../../components/SettingsChangePasswordPage';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {useChangePasswordSettingsPage} from './hook';

export type ChangePasswordSettingsPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
};

export const ChangePasswordSettingsPage = ({state, middleware, toast}: ChangePasswordSettingsPageProps) => {
  const {
    data: {onSubmit},
  } = useChangePasswordSettingsPage(state, middleware, toast);

  return <SettingsChangePasswordPage onSubmit={onSubmit} />;
};
