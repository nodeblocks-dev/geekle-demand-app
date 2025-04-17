import {CatalogFilter} from '@nodeblocks/matching-app-domain/dist/types';

import {CustomOrder} from '../../types/order';

export type OrdersResultData = {
  orders: CustomOrder[];
  onFilter: () => Promise<void>;
  onUpdateFilter: (filter: CatalogFilter) => void;
  searchText: string;
  onRedirect: (url: string) => void;
  onGetMore: () => Promise<void>;
  isLoading: boolean;
};
