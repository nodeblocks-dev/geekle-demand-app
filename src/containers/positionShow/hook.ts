import {toast} from 'react-toastify';

import {errorMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types';
import {CustomProduct} from '../../types/product';
import {ResultRender} from '../types';
import {PositionShowResultData} from './types';

export const usePositionShowPage = (
  state: AppState,
  middleware: AppMiddleware,
): ResultRender<PositionShowResultData> => {
  const product = state.product;
  if (!product) {
    return {
      type: 'render',
      data: {
        product,
        isLoggedIn: false,
        onApply: async () => {},
        onRedirect: () => {},
      },
    };
  }

  const onApply = async (product: CustomProduct) => {
    if (!state.loggedInUser) {
      middleware.redirect(routes.login);
      return;
    }
    if (!state.loggedInUser.email) {
      toast.error(errorMessages.COMMON_ERROR);
      return;
    }
    await middleware.onCreateOrder(product.organizationId, {
      customer: {
        addressLine1: state.loggedInUser.addressLine1 || '-',
        addressLine2: state.loggedInUser.addressLine2 || '-',
        email: state.loggedInUser.email,
        name: state.loggedInUser.name || '-',
        nameKana: state.loggedInUser.customFields?.katakana_name || '-',
        phone: state.loggedInUser.phoneNumber || '-',
      },
      items: [
        {
          productId: product.id,
          quantity: 1,
          variantId: product.variants[0].id,
        },
      ],
    });
  };

  return {
    type: 'render',
    data: {
      product,
      onApply,
      isLoggedIn: middleware.isLoggedIn(),
      onRedirect: middleware.redirect,
    },
  };
};
