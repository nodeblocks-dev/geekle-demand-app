import './styles.css';

import {OrderResponse} from '@basaldev/blocks-frontend-sdk/dist/src/api';
import {ListOrder} from '@nodeblocks/frontend-list-order-block';

import {formatDateWithKangi} from '../../utils/dateFormatter';
export type AppliedPageProps = {
  orders: OrderResponse<unknown>[];
};

export const AppliedPage = ({orders}: AppliedPageProps) => {
  const data = orders?.map(order => ({
    id: order.id,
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

  return (
    <div className="applied-orders-container">
      <ListOrder orders={data} hasMore={false} />
    </div>
  );
};
