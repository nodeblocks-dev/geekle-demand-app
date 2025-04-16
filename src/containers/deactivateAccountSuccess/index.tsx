import {SettingsDeactivateSuccessPage} from '../../components/SettingsDeactivateSuccess';
import {AppMiddleware} from '../../types/common';
import {useDeactivateAccountSuccessPage} from './hook';

export type DeactivateAccountSuccessPageProps = {
  middleware: AppMiddleware;
};

export const DeactivateAccountSuccessPage = ({middleware}: DeactivateAccountSuccessPageProps) => {
  const {
    data: {onRedirect},
  } = useDeactivateAccountSuccessPage(middleware);
  return <SettingsDeactivateSuccessPage onRedirect={onRedirect} />;
};
