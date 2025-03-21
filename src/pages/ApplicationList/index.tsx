import './styles.css';

import {ProductCard, Typography} from '@basaldev/blocks-frontend-framework';
import {api} from '@basaldev/blocks-frontend-sdk';
import {CatalogFilter} from '@basaldev/nodeblocks-frontend-domain-matching-app/dist/types';
import {FilterSearchPanel} from '@nodeblocks/frontend-filter-search-panel-block';
import {FilterChip} from '@nodeblocks/frontend-filter-search-panel-block/dist/blocks';
import * as ListProductsBlock from '@nodeblocks/frontend-list-products-block';
import {useEffect, useRef} from 'react';

import {routes} from '../../routes';
import {ProductCustomFields} from '../../types/product';
import {debounce} from '../../utils/common';
import {formatProductsList} from '../../utils/productFormatter';

type ApplicationListProps = {
  products: api.ProductResponse<ProductCustomFields>[];
  onRedirect: (url: string) => void;
  onFilter: () => Promise<void>;
  onUpdateFilter: (filter: CatalogFilter) => void;
  onRemoveFilter: (filter: CatalogFilter) => void;
  selectedFilters: CatalogFilter[];
  onGetMore: () => Promise<void>;
  searchText: string;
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
}: ApplicationListProps) {
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const data = formatProductsList(products, onRedirect);

  useEffect(() => {
    const onGetMoreDebounced = debounce(onGetMore, 5000);

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            console.log('load more');
            onGetMoreDebounced();
          }
        });
      },
      {
        rootMargin: '100px',
        threshold: 0.1,
      },
    );
    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }
    return () => {
      observer.disconnect();
    };
  }, [onGetMore]);

  const handleRedirect = (url: string) => () => {
    onRedirect(url);
  };

  const handleSearch = async () => {
    await onFilter();
  };

  const onSearchChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateFilter({
      label: 'search',
      groupName: 'search',
      command: 'regex',
      value: e.target.value,
      fields: ['attributes.value', 'name', 'description'],
    });
  };

  const handleRemoveFilter = async (filter: FilterChip) => {
    const data = selectedFilters?.find(el => el.value === filter.key);
    if (data) onRemoveFilter(data);
    await onFilter();
  };

  return (
    <div className="application-list-container">
      <FilterSearchPanel
        defaultSearchValue={searchText}
        onClickSearchIcon={handleSearch}
        onClickFilterButton={handleRedirect(routes.positionsFilter)}
        onSearchChange={onSearchChange}
        onClickRemoveFilter={handleRemoveFilter}
        filters={selectedFilters?.map(filter => ({
          label: filter.label,
          key: filter.value,
        }))}
      />
      {/* todo: remove hardcoded number */}
      {selectedFilters?.length > 0 && <Typography className="application-list-filter-count">80件の検索結果</Typography>}
      <ListProductsBlock.Root>
        <ListProductsBlock.GridLayout data={data}>
          {({defaultBlocks}) => {
            return {
              blocks: {
                ...defaultBlocks,
                Item: item => {
                  //todo: wait for fix of types
                  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                  //@ts-ignore
                  return <ProductCard {...item} />;
                },
              },
            };
          }}
        </ListProductsBlock.GridLayout>
      </ListProductsBlock.Root>
      <div ref={loadMoreRef} className="fetch-more-block" />
    </div>
  );
}
