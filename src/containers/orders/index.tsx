import {AppliedPage} from '../../components/AppliedPage';
import {AppMiddleware, AppState} from '../../types/common';
import {useOrdersPage} from './hook';

export type OrdersPageProps = {
  state: AppState;
  middleware: AppMiddleware;
};

export const OrdersPage = ({state, middleware}: OrdersPageProps) => {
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
