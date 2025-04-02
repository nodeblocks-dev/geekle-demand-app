import {CatalogFilter} from '@nodeblocks/matching-app-domain/dist/types';
import {Order} from '@nodeblocks/matching-app-domain/dist/types';

import {OrganizationCustomFields} from '../../types/organization';
import {ProductCustomFields} from '../../types/product';
import {UserCustomFields} from '../../types/user';

export type OrdersResultData = {
  orders: Order<unknown, OrganizationCustomFields, UserCustomFields, ProductCustomFields>[];
  onFilter: () => Promise<void>;
  onUpdateFilter: (filter: CatalogFilter) => void;
  searchText: string;
  onRedirect: (url: string) => void;
  onGetMore: () => Promise<void>;
};
