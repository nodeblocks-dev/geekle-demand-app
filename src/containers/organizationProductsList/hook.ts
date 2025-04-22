import {AppMiddleware, AppState} from '../../types/common';
import {ResultRender} from '../types';
import {OrganizationProductsListResultData} from './types';

export const useOrganizationProductsListPage = (
  state: AppState,
  middleware: AppMiddleware,
): ResultRender<OrganizationProductsListResultData> => {
  const onGetMore = async () => {
    if (!state.pagination?.organizationProducts?.nextToken || state.isLoading || !state.organization?.id) return;
    if (!state.organizationProducts?.length) return;
    await middleware.onGetMoreOrganizationProducts(
      state.organization.id,
      state.pagination?.organizationProducts?.nextToken,
      state.pageSize?.organizationApplicationList,
    );
  };

  return {
    type: 'render',
    data: {
      onGetMore,
      organizationProductsCount: state.organizationProductsCount,
      organization: state.organization,
      products: state.organizationProducts || [],
      onRedirect: middleware.redirect,
      isLoading: state.isLoading,
    },
  };
};
