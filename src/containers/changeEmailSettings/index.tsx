import {SettingsChangeEmailPage} from '../../components/SettingsChangeEmailPage';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {useChangeEmailSettingsPage} from './hook';

export type ChangeEmailSettingsPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
};

export const ChangeEmailSettingsPage = ({state, middleware, toast}: ChangeEmailSettingsPageProps) => {
  const {
    data: {onSubmit, email, newEmail, emailError, onChange, isSubmitDisabled, onInputBlur},
  } = useChangeEmailSettingsPage(state, middleware, toast);

  return (
    <SettingsChangeEmailPage
      email={email}
      newEmail={newEmail}
      emailError={emailError}
      onChange={onChange}
      isSubmitDisabled={isSubmitDisabled}
      onSubmit={onSubmit}
      onInputBlur={onInputBlur}
    />
  );
};
