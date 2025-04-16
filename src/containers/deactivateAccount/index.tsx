import {SettingsDeactivatePage} from '../../components/SettingsDeactivatePage';
import {AppMiddleware} from '../../types/common';
import {useDeactivateAccountPage} from './hook';

export type DeactivateAccountPageProps = {
  middleware: AppMiddleware;
};

export const DeactivateAccountPage = ({middleware}: DeactivateAccountPageProps) => {
  const {
    data: {onSubmit},
  } = useDeactivateAccountPage(middleware);

  return <SettingsDeactivatePage onSubmit={onSubmit} />;
};
