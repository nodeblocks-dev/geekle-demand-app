import './styles.css';

import {Typography} from '@basaldev/blocks-frontend-framework';
import {OrderResponse} from '@basaldev/blocks-frontend-sdk/dist/src/api';
import {CatalogFilter} from '@basaldev/nodeblocks-frontend-domain-matching-app/dist/types';
import {FilterSearchPanel} from '@nodeblocks/frontend-filter-search-panel-block';
import {ListOrder} from '@nodeblocks/frontend-list-order-block';

import {useLoadMore} from '../../hooks/common';
import {routes} from '../../routes';
import {formatDateWithKangi} from '../../utils/dateFormatter';

export type AppliedPageProps = {
  orders: OrderResponse<unknown>[];
  searchText: string;
  onFilter: () => Promise<void>;
  onUpdateFilter: (filter: CatalogFilter) => void;
  onRedirect: (url: string) => void;
  onGetMore: () => Promise<void>;
};

export const AppliedPage = ({
  orders,
  searchText,
  onFilter,
  onUpdateFilter,
  onRedirect,
  onGetMore,
}: AppliedPageProps) => {
  const {loadMoreRef} = useLoadMore({onGetMore});

  const data = orders?.map(order => ({
    id:
      typeof order?.lineItems?.[0]?.product === 'string'
        ? order?.lineItems?.[0]?.product
        : order?.lineItems?.[0]?.product?.id,
    //todo: wait for fix of types
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    logoUrl: order.organization?.iconImageUri,
    title: order?.lineItems?.[0]?.productName,
    //todo: wait for fix of types
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    //@ts-ignore
    subtitle: order.organization?.name,
    date: formatDateWithKangi(order.createdAt),
    status: order.status,
  }));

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
        <Typography weight="bold">応募</Typography>
      </div>
      <FilterSearchPanel
        defaultSearchValue={searchText}
        onClickSearchIcon={onFilter}
        onSearchChange={onSearchChange}
        searchPlaceholder="社名など、フリーワードで検索"
      />
      <ListOrder orders={data} hasMore={false} onClickOrder={data => onRedirect(routes.positiondId(data.id))} />
      <div ref={loadMoreRef} className="fetch-more-block" />
    </div>
  );
};
