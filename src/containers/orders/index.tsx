import {AppliedPage} from '../../pages/AppliedPage';
import {AppMiddleware, AppState} from '../../types/common';
import {useOrdersPage} from './hook';

export const OrdersPage = (state: AppState, middleware: AppMiddleware) => {
  const {
    data: {orders, onFilter, onUpdateFilter, searchText, onRedirect, onGetMore},
  } = useOrdersPage(state, middleware);

  return (
    <AppliedPage
      orders={orders}
      onFilter={onFilter}
      onUpdateFilter={onUpdateFilter}
      searchText={searchText}
      onRedirect={onRedirect}
      onGetMore={onGetMore}
    />
  );
};
