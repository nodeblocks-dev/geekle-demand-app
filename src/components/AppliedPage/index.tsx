import './styles.css';

import {Typography} from '@basaldev/blocks-frontend-framework';
import {FilterSearchPanel} from '@nodeblocks/frontend-filter-search-panel-block';
import {ListOrder} from '@nodeblocks/frontend-list-order-block';
import {type CatalogFilter} from '@nodeblocks/matching-app-domain/dist/types';

import {useLoadMore} from '../../hooks/common';
import {routes} from '../../routes';
import {CustomOrder} from '../../types/order';
import {Loader} from '../../ui-kit/Loader';
import {formatOrders} from '../../utils/orderFormatter';

export type AppliedPageProps = {
  orders: CustomOrder[];
  searchText: string;
  onFilter: () => Promise<void>;
  onUpdateFilter: (filter: CatalogFilter) => void;
  onRedirect: (url: string) => void;
  onGetMore: () => Promise<void>;
  isLoading: boolean;
};

export const AppliedPage = ({
  orders,
  searchText,
  onFilter,
  onUpdateFilter,
  onRedirect,
  onGetMore,
  isLoading,
}: AppliedPageProps) => {
  const {loadMoreRef} = useLoadMore({onGetMore});

  const data = formatOrders(orders);

  const onSearchChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateFilter({
      label: 'search',
      groupName: 'search',
      command: 'regex',
      value: e.target.value,
      fields: ['lineItems.productName', 'organization.name'],
    });
  };

  return (
    <div className="applied-orders-container">
      <div className="applied-orders-header">
        <Typography size="M" weight="bold">
          応募
        </Typography>
      </div>
      <FilterSearchPanel
        defaultSearchValue={searchText}
        onClickSearchIcon={onFilter}
        onSearchChange={onSearchChange}
        searchPlaceholder="社名など、フリーワードで検索"
      />
      {!data?.length && !isLoading ? (
        <div className="applied-orders-empty">
          <Typography size="M" weight="bold">
            応募された求人はありません
          </Typography>
        </div>
      ) : (
        <ListOrder
          orders={data}
          hasMore={false}
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          //@ts-ignore
          onClickOrder={data => (!data.isActive ? undefined : onRedirect(routes.positionId(data.id)))}
        />
      )}
      <div ref={loadMoreRef} className="fetch-more-block" />
      {isLoading && <Loader className="loader-container" />}
    </div>
  );
};
