import {LoadingScreen} from '../../components/LoadingScreen';
import {OrganizationPage} from '../../pages/OrganizationPage';
import {AppMiddleware, AppState} from '../../types/common';
import {useOrganizationShowPage} from './hook';

export const OrganizationShowPage = (state: AppState, middleware: AppMiddleware) => {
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
