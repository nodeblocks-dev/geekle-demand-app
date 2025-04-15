import ApplicationList from '../../pages/ApplicationList';
import {AppMiddleware, AppState} from '../../types/common';
import {usePositionsList} from './hook';

export const PositionsListPage = (state: AppState, middleware: AppMiddleware) => {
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
