import {fallbackIcon} from '../constants';
import {CustomOrder} from '../types/order';
import {formatDateWithKangi} from './dateFormatter';

export const formatOrders = (orders: CustomOrder[]) => {
  return orders?.map(order => {
    const isActive =
      typeof order.lineItems?.[0]?.product === 'string'
        ? false
        : order.lineItems?.[0]?.product?.publication?.status?.toLowerCase() === 'active';

    const status = order.status?.toLowerCase();
    return {
      id:
        typeof order?.lineItems?.[0]?.product === 'string'
          ? order?.lineItems?.[0]?.product
          : order?.lineItems?.[0]?.product?.id,
      logoUrl: order.organization?.iconImageUri || fallbackIcon,
      title: order?.lineItems?.[0]?.productName || '-',
      subtitle: order.organization?.name || '-',
      date: formatDateWithKangi(order.createdAt),
      status: order.status?.toLowerCase(),
      statusLabel: order.status === 'canceled' ? '公開は終了しました' : status === 'accepted' ? '応募完了' : '',
      isActive: isActive,
    };
  });
};
