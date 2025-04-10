import {fallbackIcon} from '../constants';
import {CustomOrder} from '../types/order';
import {formatDateWithKangi} from './dateFormatter';

export const formatOrders = (orders: CustomOrder[]) => {
  return orders?.map(order => ({
    id:
      typeof order?.lineItems?.[0]?.product === 'string'
        ? order?.lineItems?.[0]?.product
        : order?.lineItems?.[0]?.product?.id,
    logoUrl: order.organization?.iconImageUri || fallbackIcon,
    title: order?.lineItems?.[0]?.productName || '-',
    subtitle: order.organization?.name || '-',
    date: formatDateWithKangi(order.createdAt),
    status: order.status,
  }));
};
