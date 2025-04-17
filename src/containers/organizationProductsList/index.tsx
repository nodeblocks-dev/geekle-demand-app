import {OrganiztionApplications} from '../../components/OrganizationApplications';
import {AppMiddleware, AppState} from '../../types/common';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {useOrganizationProductsListPage} from './hook';

export type OrganizationProductsListPageProps = {
  state: AppState;
  middleware: AppMiddleware;
};

export const OrganizationProductsListPage = ({state, middleware}: OrganizationProductsListPageProps) => {
  const {
    data: {organizationProductsCount, organization, products, onRedirect, onGetMore, isLoading},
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
      isLoading={isLoading}
    />
  );
};
