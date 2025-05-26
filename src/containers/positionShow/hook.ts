import {useEffect, useState} from 'react';
import {toast} from 'react-toastify';

import {errorMessages} from '../../constants';
import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';
import {CustomProduct} from '../../types/product';
import {ResultRender} from '../types';
import {PositionShowData} from './types';

export const usePositionShowPage = (state: AppState, middleware: AppMiddleware): ResultRender<PositionShowData> => {
  const isUserApplied = !!state.order?.lineItems.some(item =>
    typeof item.product === 'string' ? false : item.product.id === state.product?.id,
  );

  const [modal, setModal] = useState<'apply' | 'login' | 'success' | undefined>(undefined);
  const [isApplied, setIsApplied] = useState(isUserApplied);

  useEffect(() => {
    setIsApplied(isUserApplied);
  }, [isUserApplied]);

  const product = state.product;
  if (!product) {
    return {
      type: 'render',
      data: {
        product: {} as CustomProduct,
        isLoggedIn: false,
        onApply: async () => {},
        onRedirect: () => {},
        productsCount: 0,
        modal: undefined,
        handleSetModal: () => {},
        isApplied: false,
        applicantName: '-',
      },
    };
  }

  const handleSetModal = (modal: 'apply' | 'login' | 'success' | undefined) => {
    if (modal === 'success') {
      setIsApplied(true);
    }
    setModal(modal);
  };

  const onApply = async (product: CustomProduct) => {
    if (!state.loggedInUser) {
      middleware.redirect(routes.login);
      return;
    }
    if (!state.loggedInUser.email) {
      toast.error(errorMessages.COMMON_ERROR);
      return;
    }
    const yearsExperience = state.loggedInUser.customFields?.years_experience
      ? Object.fromEntries(
          Object.entries(state.loggedInUser.customFields.years_experience).filter(([, value]) => value !== null),
        )
      : {};

    await middleware.onCreateOrder(product.organizationId, {
      customer: {
        addressLine1: state.loggedInUser.addressLine1 || '-',
        addressLine2: state.loggedInUser.addressLine2 || '-',
        addressLine3: state.loggedInUser.addressLine3 || '-',
        email: state.loggedInUser.email,
        name: state.loggedInUser.name || '-',
        nameKana: state.loggedInUser.customFields?.katakana_name || '-',
        phone: state.loggedInUser.phoneNumber || '-',
      },
      customFields: {
        demand_user_info: {
          profession_category_names: state.loggedInUser.customFields?.profession_category_names || [],
          skills: state.loggedInUser.customFields?.skills || [],
          years_experience: yearsExperience,
          compensation_type: state.loggedInUser.customFields?.compensation_type || '',
          compensation_amount: state.loggedInUser.customFields?.compensation_amount || '',
        },
      },
      items: [
        {
          productId: product.id,
          quantity: 1,
          variantId: product.variants?.[0]?.id || '',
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
      productsCount: state.organizationProductsCount,
      modal,
      handleSetModal,
      isApplied,
      applicantName: state.loggedInUser?.name || '-',
    },
  };
};
