import {SettingsPage} from '../../pages/SettingsPage';
import {AppMiddleware, AppState} from '../../types/common';
import {useUserSettingsPage} from './hook';

export const UserSettingsPage = (state: AppState, middleware: AppMiddleware) => {
  const {
    data: {onRedirect, email},
  } = useUserSettingsPage(state, middleware);

  return <SettingsPage onRedirect={onRedirect} email={email} />;
};
