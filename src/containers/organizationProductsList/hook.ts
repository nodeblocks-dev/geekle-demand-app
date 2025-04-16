import {AppMiddleware, AppState} from '../../types/common';
import {ResultRender} from '../types';
import {OrganizationProductsListResultData} from './types';

export const useOrganizationProductsListPage = (
  state: AppState,
  middleware: AppMiddleware,
): ResultRender<OrganizationProductsListResultData> => {
  const onGetMore = async () => {
    if (!state.pagination?.organizationProducts?.nextToken || !state.pageSize?.organizationApplicationList) {
      return;
    }

    if (state.organization?.id)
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
    },
  };
};
