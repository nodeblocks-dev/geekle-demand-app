import {SettingsDeactivatePage} from '../../pages/SettingsDeactivatePage';
import {AppMiddleware} from '../../types';
import {useDeactivateAccountPage} from './hook';

export const DeactivateAccountPage = (middleware: AppMiddleware) => {
  const {
    data: {onSubmit},
  } = useDeactivateAccountPage(middleware);

  return <SettingsDeactivatePage onSubmit={onSubmit} />;
};
