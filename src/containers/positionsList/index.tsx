import ApplicationList from '../../components/ApplicationList';
import {AppMiddleware, AppState} from '../../types/common';
import {usePositionsList} from './hook';

export type PositionsListPageProps = {
  state: AppState;
  middleware: AppMiddleware;
};

export const PositionsListPage = ({state, middleware}: PositionsListPageProps) => {
  const {
    data: {
      products,
      selectedFilters,
      searchText,
      totalCount,
      onRedirect,
      onFilter,
      onUpdateFilter,
      onRemoveFilter,
      onGetMore,
    },
  } = usePositionsList(state, middleware);

  return (
    <ApplicationList
      products={products}
      selectedFilters={selectedFilters}
      searchText={searchText}
      totalCount={totalCount}
      onRedirect={onRedirect}
      onFilter={onFilter}
      onUpdateFilter={onUpdateFilter}
      onRemoveFilter={onRemoveFilter}
      onGetMore={onGetMore}
    />
  );
};
