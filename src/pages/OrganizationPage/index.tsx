import './styles.css';

import {type api} from '@basaldev/blocks-frontend-sdk';
import {ViewOrganization} from '@nodeblocks/frontend-view-organization-block';

import {OrganizationTabs} from '../../components/OrganizationTabs';
import {routes} from '../../routes';
import {OrganizationCustomFields} from '../../types/organization';
import {formatOrganization} from '../../utils/organizationFormatter';

export type OrganizationPageProps = {
  organizationProductsCount: number;
  organization: api.OrganizationResponse<OrganizationCustomFields>;
  onRedirect: (url: string) => void;
};

const labels = {
  companyAbout: '企業について',
  companyActivities: '事業内容',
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
      <ViewOrganization data={data} labels={labels} />
    </div>
  );
};
