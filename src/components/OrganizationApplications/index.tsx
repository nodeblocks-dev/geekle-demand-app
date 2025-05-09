import './styles.css';

import {ProductCard, Typography} from '@basaldev/blocks-frontend-framework';
import {type api} from '@basaldev/blocks-frontend-sdk';
import * as ListProductsBlock from '@nodeblocks/frontend-list-products-block';

import {fallbackImageNoBackground} from '../../constants';
import {useLoadMore} from '../../hooks/common';
import {routes} from '../../routes';
import {CustomOrganization} from '../../types/organization';
import {ProductCustomFields} from '../../types/product';
import {Loader} from '../../ui-kit/Loader';
import {OrganizationTabs} from '../../ui-kit/OrganizationTabs';
import {formatProductsList} from '../../utils/productFormatter';

export type OrganizationApplicationsProps = {
  organizationProductsCount: number;
  organization: CustomOrganization;
  products: api.ProductResponse<ProductCustomFields>[];
  onRedirect: (url: string) => void;
  onGetMore: () => Promise<void>;
  isLoading: boolean;
};

export const OrganiztionApplications = ({
  organizationProductsCount,
  organization,
  products,
  onRedirect,
  onGetMore,
  isLoading,
}: OrganizationApplicationsProps) => {
  const {loadMoreRef} = useLoadMore({onGetMore});
  const data = formatProductsList(products, onRedirect);

  const handleRedirect = () => {
    if (!organization?.id) return;
    onRedirect(routes.organizationById(organization.id));
  };

  return (
    <div className="organization-applications-container">
      <OrganizationTabs activeTab="list" productsCount={organizationProductsCount} onRedirect={handleRedirect} />
      <div className="organization-applications-logo">
        <img src={organization?.logoImageUri || fallbackImageNoBackground} alt={organization?.name} />
      </div>
      <div className="organization-applications-title">
        <Typography size="L" weight="bold">
          {organization?.name}
        </Typography>
      </div>
      <div className="organization-applications-description">
        <span className="material-symbols-outlined">check_circle</span>
        <Typography size="M" weight="bold">
          募集中の求人
        </Typography>
      </div>
      <ListProductsBlock.Root>
        <ListProductsBlock.GridLayout data={data}>
          {({defaultBlocks}) => {
            return {
              blocks: {
                ...defaultBlocks,
                item: (
                  <ProductCard
                    href={''}
                    imageUrl={''}
                    onNavigate={function (): void {
                      throw new Error('Function not implemented.');
                    }}
                    subtitle={''}
                    title={''}
                  />
                ),
              },
            };
          }}
        </ListProductsBlock.GridLayout>
      </ListProductsBlock.Root>
      <div ref={loadMoreRef} className="fetch-more-block" />
      {isLoading && <Loader className="loader-container" />}
    </div>
  );
};
