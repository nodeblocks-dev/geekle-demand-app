import {LoadingScreen} from '../../components/LoadingScreen';
import {OrganiztionApplications} from '../../pages/OrganizationApplications';
import {AppMiddleware, AppState} from '../../types/common';
import {useOrganizationProductsListPage} from './hook';

export const OrganizationProductsListPage = (state: AppState, middleware: AppMiddleware) => {
  const {
    data: {organizationProductsCount, organization, products, onRedirect, onGetMore},
  } = useOrganizationProductsListPage(state, middleware);

  if (!organization) {
    return <LoadingScreen />;
  }

  return (
    <OrganiztionApplications
      organization={organization}
      organizationProductsCount={organizationProductsCount}
      products={products}
      onRedirect={onRedirect}
      onGetMore={onGetMore}
    />
  );
};
