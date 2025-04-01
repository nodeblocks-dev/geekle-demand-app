import {CustomOrganization} from '../../types/organization';

export type OrganizationShowResultData = {
  organizationProductsCount: number;
  onRedirect: (url: string) => void;
  organization?: CustomOrganization;
};
