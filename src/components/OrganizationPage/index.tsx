import './styles.css';

import {type api} from '@basaldev/blocks-frontend-sdk';
import {ViewOrganization} from '@nodeblocks/frontend-view-organization-block';

import {routes} from '../../routes';
import {OrganizationCustomFields} from '../../types/organization';
import {OrganizationTabs} from '../../ui-kit/OrganizationTabs';
import {formatOrganization} from '../../utils/organizationFormatter';
import {Tags} from './blocks';

export type OrganizationPageProps = {
  organizationProductsCount: number;
  organization: api.OrganizationResponse<OrganizationCustomFields>;
  onRedirect: (url: string) => void;
};

const labels = {
  companyAbout: '事業内容',
  companyActivities: '企業について',
  companyRegisteredInformation: '企業情報',
};

export const OrganizationPage = ({organizationProductsCount, organization, onRedirect}: OrganizationPageProps) => {
  const data = formatOrganization(organization);

  const handleRedirect = () => {
    if (!organization.id) return;
    onRedirect(routes.organizationPositionsList(organization.id));
  };

  return (
    <div className="view-organization-container">
      {organization.id && (
        <OrganizationTabs
          activeTab="organization"
          productsCount={organizationProductsCount}
          onRedirect={handleRedirect}
        />
      )}
      <ViewOrganization
        data={data}
        labels={labels}
        blockOrder={[
          'companyBanner',
          'companyName',
          'tags',
          'businessActivities',
          'aboutCompany',
          'corporateInformation',
        ]}
      >
        {({defaultBlocks, blockOrder}) => {
          return {
            blocks: {
              ...defaultBlocks,
              tags: <Tags tags={data.companyTags} />,
            },
            blockOrder: blockOrder,
          };
        }}
      </ViewOrganization>
    </div>
  );
};
