import {OrganiztionApplications} from '../../pages/OrganizationApplications';
import {AppMiddleware, AppState} from '../../types';
import {useOrganizationProductsListPage} from './hook';

export const OrganizationProductsListPage = (state: AppState, middleware: AppMiddleware) => {
  const {
    data: {organizationProductsCount, products, onRedirect, onGetMore},
  } = useOrganizationProductsListPage(state, middleware);

  return (
    <OrganiztionApplications
      organizationProductsCount={organizationProductsCount}
      products={products}
      onRedirect={onRedirect}
      onGetMore={onGetMore}
    />
  );
};
