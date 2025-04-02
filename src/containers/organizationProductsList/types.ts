import {CustomProduct} from '../../types/product';

export type OrganizationProductsListResultData = {
  organizationProductsCount: number;
  products: CustomProduct[];
  onRedirect: (url: string) => void;
  onGetMore: () => Promise<void>;
};
