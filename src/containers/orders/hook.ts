import {AppMiddleware, AppState, UpdateState} from '../../types/common';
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
    await middleware.onFilterOrders();
  };

  return {
    type: 'render',
    data: {
      onGetMore,
      orders: state.ordersList || [],
      onFilter: onFilter,
      onUpdateFilter: middleware.onChangeSearchFilter,
      searchText: state.searchFilter?.keyword || '',
      onRedirect: middleware.redirect,
      isLoading: state.isLoading,
    },
  };
};
