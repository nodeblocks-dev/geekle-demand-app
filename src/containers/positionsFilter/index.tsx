import {ApplicationListFilter} from '../../components/ApplicationListFilter';
import {AppMiddleware, AppState, UpdateState} from '../../types/common';
import {usePositionsFilterPage} from './hook';

export type PositionsFilterPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  updateState: UpdateState;
};

export const PositionsFilterPage = ({state, middleware, updateState}: PositionsFilterPageProps) => {
  const {
    data: {onSelectFilter, onRemoveFilter, selectedFilters, onResetFilter, onRedirect, categories, attributes},
  } = usePositionsFilterPage(state, middleware, updateState);

  return (
    <ApplicationListFilter
      onSelectFilter={onSelectFilter}
      onRemoveFilter={onRemoveFilter}
      selectedFilters={selectedFilters}
      onResetFilter={onResetFilter}
      onRedirect={onRedirect}
      categories={categories}
      attributes={attributes}
    />
  );
};
