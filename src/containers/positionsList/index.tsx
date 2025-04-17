import ApplicationList from '../../components/ApplicationList';
import {AppMiddleware, AppState, UpdateState} from '../../types/common';
import {usePositionsList} from './hook';

export type PositionsListPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
};

export const PositionsListPage = ({state, middleware, updateState}: PositionsListPageProps) => {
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
      isLoading,
    },
  } = usePositionsList(state, middleware, updateState);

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
      isLoading={isLoading}
    />
  );
};
