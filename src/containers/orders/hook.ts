import {AppMiddleware, AppState, UpdateState} from '../../types/common';
import {CustomOrder} from '../../types/order';
import {CustomProduct} from '../../types/product';
import {ResultRender} from '../types';
import {OrdersResultData} from './types';

export const useOrdersPage = (
  state: AppState,
  middleware: AppMiddleware,
  updateState: UpdateState,
): ResultRender<OrdersResultData> => {
  const onGetMore = async () => {
    if (!state.pagination?.orders?.nextToken || state.isLoading || !state?.ordersList?.length) return;
    await middleware.onGetMoreOrders(state.pagination?.orders?.nextToken, state.pageSize?.ordersList);
  };

  const onFilter = async () => {
    updateState('ordersList', []);
    await middleware.onFilterOrders(undefined, {
      expand: ['lineItems.product'],
      pagination: {
        type: 'token',
        limit: state.pageSize?.ordersList,
      },
    });
  };

  const filterOrders = (orderList?: CustomOrder[]) => {
    if (!orderList) return [];

    return orderList.filter(({lineItems}) => {
      const firstItem = lineItems[0];
      if (!firstItem) return false;

      const {publication} = firstItem.product as unknown as CustomProduct;

      const now = new Date().getTime();

      const isAfterSince = !publication?.since ? true : now > new Date(publication.since).getTime();
      const isBeforeUntil = !publication?.until ? true : now < new Date(publication.until).getTime();

      const isInsideTimeRange = isAfterSince && isBeforeUntil;

      return publication?.status === 'ACTIVE' && isInsideTimeRange;
    });
  };

  return {
    type: 'render',
    data: {
      onGetMore,
      orders: filterOrders(state.ordersList),
      onFilter: onFilter,
      onUpdateFilter: middleware.onChangeSearchFilter,
      searchText: state.searchFilter?.keyword || '',
      onRedirect: middleware.redirect,
      isLoading: state.isLoading,
    },
  };
};
