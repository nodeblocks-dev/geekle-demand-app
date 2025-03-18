import {NBError} from '@basaldev/nodeblocks-frontend-domain-matching-app/dist/types';

import {errorMessages} from '../constants';

export const getErrorMessage = (errors: NBError[]) => {
  const last = errors[errors.length - 1];
  if (!last) {
    return '';
  }
  return errorMessages[last?.code?.toUpperCase() as keyof typeof errorMessages] || errorMessages.COMMON_ERROR;
};

export const getTotalPages = (total: number, pageSize: number) => {
  return Math.ceil(total / pageSize);
};
