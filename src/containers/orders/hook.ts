import {AppMiddleware, AppState} from '../../types';
import {ResultRender} from '../types';
import {OrdersResultData} from './types';

export const useOrdersPage = (state: AppState, middleware: AppMiddleware): ResultRender<OrdersResultData> => {
  const onGetMore = async () => {
    if (!state.pagination?.orders?.nextToken || !state.pageSize?.ordersList) {
      return;
    }
    await middleware.onGetMoreOrders(state.pagination?.orders?.nextToken, state.pageSize?.ordersList);
  };

  return {
    type: 'render',
    data: {
      onGetMore,
      orders: state.ordersForUser || [],
      onFilter: middleware.onFilterOrders,
      onUpdateFilter: middleware.onChangeSearchFilter,
      searchText: state.searchFilter?.keyword || '',
      onRedirect: middleware.redirect,
    },
  };
};
