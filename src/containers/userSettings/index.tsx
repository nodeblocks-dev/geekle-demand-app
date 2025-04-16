import {SettingsPage} from '../../components/SettingsPage';
import {AppMiddleware, AppState} from '../../types/common';
import {useUserSettingsPage} from './hook';

export type UserSettingsPageProps = {
  state: AppState;
  middleware: AppMiddleware;
};

export const UserSettingsPage = ({state, middleware}: UserSettingsPageProps) => {
  const {
    data: {onRedirect, email},
  } = useUserSettingsPage(state, middleware);

  return <SettingsPage onRedirect={onRedirect} email={email} />;
};
