import {type Order} from '@nodeblocks/matching-app-domain/dist/types';

import {OrganizationCustomFields} from './organization';
import {ProductCustomFields} from './product';
import {UserCustomFields} from './user';

export type OrderCustomFields = {
  demand_user_info: object;
};

export type CustomOrder = Order<OrderCustomFields, OrganizationCustomFields, UserCustomFields, ProductCustomFields>;
