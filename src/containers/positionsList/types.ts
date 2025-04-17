import {CatalogFilter} from '@nodeblocks/matching-app-domain/dist/types';

import {CustomProduct} from '../../types/product';

export type PositionsListResultData = {
  products: CustomProduct[];
  selectedFilters: CatalogFilter[];
  searchText: string;
  totalCount: number;
  onRedirect: (url: string) => void;
  onFilter: () => Promise<void>;
  onUpdateFilter: (filter: CatalogFilter) => void;
  onRemoveFilter: (filter: CatalogFilter) => void;
  onGetMore: () => Promise<void>;
  isLoading: boolean;
};
