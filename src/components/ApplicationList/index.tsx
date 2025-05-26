import './styles.css';

import {ProductCard, Typography} from '@basaldev/blocks-frontend-framework';
import {type api} from '@basaldev/blocks-frontend-sdk';
import {FilterSearchPanel} from '@nodeblocks/frontend-filter-search-panel-block';
import {FilterChip} from '@nodeblocks/frontend-filter-search-panel-block/dist/blocks';
import * as ListProductsBlock from '@nodeblocks/frontend-list-products-block';
import {type CatalogFilter} from '@nodeblocks/matching-app-domain/dist/types';

import {useLoadMore} from '../../hooks/common';
import {routes} from '../../routes';
import {translations} from '../../translations';
import {ProductCustomFields} from '../../types/product';
import {Loader} from '../../ui-kit/Loader';
import {formatProductsList} from '../../utils/productFormatter';

type ApplicationListProps = {
  products: api.ProductResponse<ProductCustomFields>[];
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

export default function ApplicationList({
  products,
  onRedirect,
  onUpdateFilter,
  onFilter,
  selectedFilters,
  onRemoveFilter,
  onGetMore,
  searchText,
  totalCount,
  isLoading,
}: ApplicationListProps) {
  const {loadMoreRef} = useLoadMore({onGetMore});

  const data = formatProductsList(products, onRedirect);

  const handleRedirect = (url: string) => () => {
    onRedirect(url);
  };

  const onSearchChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateFilter({
      label: 'search',
      groupName: 'search',
      command: 'regex',
      value: e.target.value,
      fields: ['attributes.value', 'name', 'description', 'customFields.position_requirements'],
    });
  };

  const handleRemoveFilter = async (filter: FilterChip) => {
    const data = selectedFilters?.find(el => el.value === filter.key);
    if (data) onRemoveFilter(data);
    await onFilter();
  };

  const onKeyPressUp = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onFilter();
    }
  };

  return (
    <div className="application-list-container">
      <FilterSearchPanel
        defaultSearchValue={searchText}
        onClickSearchIcon={onFilter}
        onKeyPressUp={onKeyPressUp}
        searchPlaceholder="社名など、フリーワードで検索"
        onClickFilterButton={handleRedirect(routes.positionsFilter)}
        onSearchChange={onSearchChange}
        onClickRemoveFilter={handleRemoveFilter}
        filters={selectedFilters?.map(filter => ({
          label: filter.label,
          key: filter.value,
          groupName: translations.filterGroups[filter.groupName as keyof typeof translations.filterGroups],
        }))}
      />
      {selectedFilters?.length > 0 && (
        <div className="application-list-filter-count">
          <Typography>{totalCount} 件の検索結果</Typography>
        </div>
      )}
      <ListProductsBlock.Root>
        <ListProductsBlock.GridLayout data={data}>
          {({defaultBlocks}) => {
            return {
              blocks: {
                ...defaultBlocks,
                item: (
                  <ProductCard
                    href={''}
                    imageUrl={''}
                    onNavigate={function (): void {
                      throw new Error('Function not implemented.');
                    }}
                    subtitle={''}
                    title={''}
                  />
                ),
              },
            };
          }}
        </ListProductsBlock.GridLayout>
      </ListProductsBlock.Root>
      <div ref={loadMoreRef} className="fetch-more-block" />
      {isLoading && <Loader className="loader-container" />}
    </div>
  );
}
