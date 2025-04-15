import {AppMiddleware, AppState} from '../../types/common';
import {ResultRender} from '../types';
import {OrdersResultData} from './types';

export const useOrdersPage = (state: AppState, middleware: AppMiddleware): ResultRender<OrdersResultData> => {
  const onGetMore = async () => {
    if (!state.pagination?.orders?.nextToken || !state.pageSize?.ordersList) {
      return;
    }
    await middleware.onGetMoreOrders(state.pagination?.orders?.nextToken, state.pageSize?.ordersList);
  };

  const onFilter = async () => {
    await middleware.onFilterOrders();
  };

  return {
    type: 'render',
    data: {
      onGetMore,
      orders: state.ordersForUser || [],
      onFilter: onFilter,
      onUpdateFilter: middleware.onChangeSearchFilter,
      searchText: state.searchFilter?.keyword || '',
      onRedirect: middleware.redirect,
    },
  };
};
