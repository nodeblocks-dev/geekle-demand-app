import {CustomOrganization} from '../../types/organization';
import {CustomProduct} from '../../types/product';

export type OrganizationProductsListResultData = {
  organizationProductsCount: number;
  organization?: CustomOrganization;
  products: CustomProduct[];
  onRedirect: (url: string) => void;
  onGetMore: () => Promise<void>;
  isLoading: boolean;
};
