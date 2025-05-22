import {type NBError} from '@nodeblocks/matching-app-domain/dist/types';

import {errorMessages} from '../constants';

export const getErrorMessage = (errors: NBError[]) => {
  const last = errors[errors.length - 1];
  if (!last) {
    return '';
  }
  const code = last?.code?.toUpperCase();
  return code == 'PASSWORD_INVALID'
    ? last.message
    : errorMessages[code as keyof typeof errorMessages] || errorMessages.COMMON_ERROR;
};

export const getTotalPages = (total: number, pageSize: number) => {
  return Math.ceil(total / pageSize) || 1;
};

export function getAvatarColor(topicId: string) {
  return String((topicId?.charCodeAt(topicId?.length - 1) % 10) + 1) as
    | '1'
    | '2'
    | '3'
    | '4'
    | '5'
    | '6'
    | '7'
    | '8'
    | '9'
    | '10';
}
