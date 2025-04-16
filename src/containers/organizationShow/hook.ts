import {AppMiddleware, AppState} from '../../types/common';
import {ResultRender} from '../types';
import {OrganizationShowResultData} from './types';

export const useOrganizationShowPage = (
  state: AppState,
  middleware: AppMiddleware,
): ResultRender<OrganizationShowResultData> => {
  const organization = state.organization;
  if (!organization) {
    return {
      type: 'render',
      data: {
        organization,
        organizationProductsCount: 0,
        onRedirect: () => {},
      },
    };
  }

  return {
    type: 'render',
    data: {
      organization,
      organizationProductsCount: state.organizationProductsCount,
      onRedirect: middleware.redirect,
    },
  };
};
