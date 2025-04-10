import {type Order} from '@nodeblocks/matching-app-domain/dist/types';

import {OrganizationCustomFields} from './organization';
import {ProductCustomFields} from './product';
import {UserCustomFields} from './user';

export type CustomOrder = Order<unknown, OrganizationCustomFields, UserCustomFields, ProductCustomFields>;
