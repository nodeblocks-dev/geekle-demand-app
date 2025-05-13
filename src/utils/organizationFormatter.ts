import {IconType} from '@basaldev/blocks-frontend-framework';
import {type api} from '@basaldev/blocks-frontend-sdk';

import {fallbackImageNoBackground} from '../constants';
import {OrganizationCustomFields} from '../types/organization';

export const formatOrganization = (organization: api.OrganizationResponse<OrganizationCustomFields>) => {
  return {
    companyName: organization?.name,
    companyLogoUrl: organization?.logoImageUri || fallbackImageNoBackground,

    companyTags: [
      {key: 'industry', value: organization?.customFields?.industry || '-', icon: 'business' as IconType},
      {key: 'url', value: organization?.url || '-', icon: 'language' as IconType, link: organization?.url},
    ],
    companyAbout: organization?.description,
    companyActivities: organization?.customFields?.organization_summary,
    companyRegisteredInformation: [
      {key: '会社名', value: organization?.name || '-'},
      {
        key: '本社所在地',
        value: `${organization?.addressLine3} ${organization?.addressLine2} ${organization?.addressLine1}`,
      },
    ],
  };
};
