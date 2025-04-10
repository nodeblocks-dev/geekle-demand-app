import {Middleware, State} from '@nodeblocks/matching-app-domain/dist/types';

import {OrderCustomFields} from './order';
import {OrganizationCustomFields} from './organization';
import {ProductCustomFields} from './product';
import {UserCustomFields} from './user';

export type AppMiddleware = Middleware<
  OrderCustomFields,
  OrganizationCustomFields,
  ProductCustomFields,
  unknown,
  UserCustomFields
>;
export type AppState = State<
  OrderCustomFields,
  OrganizationCustomFields,
  ProductCustomFields,
  unknown,
  UserCustomFields
>;

export type UpdateState = (key: keyof AppState, value: AppState[typeof key]) => void;
