import './styles.css';

import {ProductCard, Typography} from '@basaldev/blocks-frontend-framework';
import {type api} from '@basaldev/blocks-frontend-sdk';
import * as ListProductsBlock from '@nodeblocks/frontend-list-products-block';

import {OrganizationTabs} from '../../components/OrganizationTabs';
import {useLoadMore} from '../../hooks/common';
import {routes} from '../../routes';
import {ProductCustomFields} from '../../types/product';
import {formatProductsList} from '../../utils/productFormatter';

export type OrganizationApplicationsProps = {
  organizationProductsCount: number;
  products: api.ProductResponse<ProductCustomFields>[];
  onRedirect: (url: string) => void;
  onGetMore: () => Promise<void>;
};

export const OrganiztionApplications = ({
  organizationProductsCount,
  products,
  onRedirect,
  onGetMore,
}: OrganizationApplicationsProps) => {
  const {loadMoreRef} = useLoadMore({onGetMore});
  const organization = products?.[0]?.organization;
  const data = formatProductsList(products, onRedirect);

  const handleRedirect = () => {
    if (!organization?.id) return;
    onRedirect(routes.organizationById(organization.id));
  };

  return (
    <div className="organization-applications-container">
      <OrganizationTabs activeTab="list" productsCount={organizationProductsCount} onRedirect={handleRedirect} />
      <div className="organization-applications-logo">
        {organization?.logoImageUri && <img src={organization?.logoImageUri} alt={organization?.name} />}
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
    </div>
  );
};
