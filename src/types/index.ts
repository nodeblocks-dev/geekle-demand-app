import {Middleware, State} from '@nodeblocks/matching-app-domain/dist/types';

import {OrganizationCustomFields} from './organization';
import {ProductCustomFields} from './product';
import {UserCustomFields} from './user';

export type AppMiddleware = Middleware<
  unknown,
  OrganizationCustomFields,
  ProductCustomFields,
  unknown,
  UserCustomFields
>;
export type AppState = State<unknown, OrganizationCustomFields, ProductCustomFields, unknown, UserCustomFields>;

export type UpdateState = (key: keyof AppState, value: AppState[typeof key]) => void;
