import {AppMiddleware, AppState, UpdateState} from '../../types/common';
import {ResultRender} from '../types';
import {PositionsFilterResultData} from './types';

export const usePositionsFilterPage = (
  state: AppState,
  middleware: AppMiddleware,
  updateState: UpdateState,
): ResultRender<PositionsFilterResultData> => {
  const onResetFilter = () => {
    updateState('searchFilter', {
      keyword: '',
      keywordQuery: '',
      filterQuery: '',
      selectedFilters: [],
    });
  };

  return {
    type: 'render',
    data: {
      onResetFilter,
      selectedFilters: state.searchFilter?.selectedFilters || [],
      categories: state.categories || [],
      attributes: state.attributes || [],
      onSelectFilter: middleware.onSelectFilter,
      onRemoveFilter: middleware.onRemoveSelectedFilter,
      onRedirect: middleware.redirect,
    },
  };
};
