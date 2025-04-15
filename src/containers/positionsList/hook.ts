import {AppMiddleware, AppState} from '../../types/common';
import {ResultRender} from '../types';
import {PositionsListResultData} from './types';

export const usePositionsList = (state: AppState, middleware: AppMiddleware): ResultRender<PositionsListResultData> => {
  const onGetMore = async () => {
    if (!state.pagination?.products?.nextToken || !state.pageSize?.productsList) {
      return;
    }
    await middleware.onGetMoreProducts(state.pagination?.products?.nextToken, state.pageSize?.productsList);
  };

  const onFilter = async () => {
    await middleware.onFilterProducts();
  };

  return {
    type: 'render',
    data: {
      onGetMore,
      products: state.products || [],
      selectedFilters: state.searchFilter?.selectedFilters || [],
      searchText: state.searchFilter?.keyword || '',
      totalCount: state.pagination?.products?.total || 0,
      onRedirect: middleware.redirect,
      onFilter: onFilter,
      onUpdateFilter: middleware.onChangeSearchFilter,
      onRemoveFilter: middleware.onRemoveSelectedFilter,
    },
  };
};
