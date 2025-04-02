import {CatalogFilter} from '@nodeblocks/matching-app-domain/dist/types';

import {Attribute, Category} from '../../types/common';

export type PositionsFilterResultData = {
  selectedFilters: CatalogFilter[];
  categories: Category[];
  attributes: Attribute[];
  onSelectFilter: (filter: CatalogFilter) => void;
  onRemoveFilter: (filter: CatalogFilter) => void;
  onResetFilter: () => void;
  onRedirect: (url: string) => void;
};
