import {AppliedPage} from '../../components/AppliedPage';
import {AppMiddleware, AppState, UpdateState} from '../../types/common';
import {useOrdersPage} from './hook';

export type OrdersPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
};

export const OrdersPage = ({state, middleware, updateState}: OrdersPageProps) => {
  const {
    data: {orders, onFilter, onUpdateFilter, searchText, onRedirect, onGetMore, isLoading},
  } = useOrdersPage(state, middleware, updateState);

  return (
    <AppliedPage
      orders={orders}
      onFilter={onFilter}
      onUpdateFilter={onUpdateFilter}
      searchText={searchText}
      onRedirect={onRedirect}
      onGetMore={onGetMore}
      isLoading={isLoading}
    />
  );
};
