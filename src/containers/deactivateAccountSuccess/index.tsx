import {SettingsDeactivateSuccessPage} from '../../pages/SettingsDeactivateSuccess';
import {AppMiddleware} from '../../types/common';
import {useDeactivateAccountSuccessPage} from './hook';

export const DeactivateAccountSuccessPage = (middleware: AppMiddleware) => {
  const {
    data: {onRedirect},
  } = useDeactivateAccountSuccessPage(middleware);
  return <SettingsDeactivateSuccessPage onRedirect={onRedirect} />;
};
