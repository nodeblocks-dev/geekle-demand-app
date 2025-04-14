import {api} from '@basaldev/blocks-frontend-sdk';

import {routes} from '../routes';

export type ErrorMessage = {
  code: string;
  message: string;
};

export type RouteKeys = keyof typeof routes;
export type Routes = Record<RouteKeys, string>;

export type Pagination = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export type Category = api.CategoryResponse;
export type Attribute = api.AttributeResponse;
export type Topic = api.TopicResponse;

export type Toast = {
  success: (message: string) => void;
  error: (message: string) => void;
};
