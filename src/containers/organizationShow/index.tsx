import {OrganizationPage} from '../../components/OrganizationPage';
import {AppMiddleware, AppState} from '../../types/common';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {useOrganizationShowPage} from './hook';

export type OrganizationShowPageProps = {
  state: AppState;
  middleware: AppMiddleware;
};

export const OrganizationShowPage = ({state, middleware}: OrganizationShowPageProps) => {
  const {
    data: {organization, organizationProductsCount, onRedirect},
  } = useOrganizationShowPage(state, middleware);

  if (!organization) {
    return <LoadingScreen />;
  }

  return (
    <OrganizationPage
      organizationProductsCount={organizationProductsCount}
      organization={organization}
      onRedirect={onRedirect}
    />
  );
};
