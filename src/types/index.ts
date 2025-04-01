import {Middleware, State} from '@nodeblocks/matching-app-domain/dist/types';

import {OrganizationCustomFields} from './organization';
import {UserCustomFields} from './user';
import {ProductCustomFields} from './product';

export type AppMiddleware = Middleware<unknown, OrganizationCustomFields, ProductCustomFields, unknown, UserCustomFields>;
export type AppState = State<unknown, OrganizationCustomFields, ProductCustomFields, unknown, UserCustomFields>;
