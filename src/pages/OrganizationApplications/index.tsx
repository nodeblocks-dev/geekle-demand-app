import './styles.css';

import {ProductCard, Typography} from '@basaldev/blocks-frontend-framework';
import {api} from '@basaldev/blocks-frontend-sdk';
import * as ListProductsBlock from '@nodeblocks/frontend-list-products-block';
import {useEffect, useRef} from 'react';

import {OrganizationTabs} from '../../components/OrganizationTabs';
import {routes} from '../../routes';
import {ProductCustomFields} from '../../types/product';
import {debounce} from '../../utils/common';
import {formatProductsList} from '../../utils/productFormatter';

export type OrganizationApplicationsProps = {
  organizationProductsCount: number;
  products: api.ProductResponse<ProductCustomFields>[];
  onRedirect: (url: string) => void;
  onGetMore: () => void;
};

export const OrganiztionApplications = ({
  organizationProductsCount,
  products,
  onRedirect,
  onGetMore,
}: OrganizationApplicationsProps) => {
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const organization = products?.[0]?.organization;
  const data = formatProductsList(products, onRedirect);

  const handleRedirect = () => {
    if (!organization?.id) return;
    onRedirect(routes.organizationById(organization.id));
  };

  useEffect(() => {
    const onGetMoreDebounced = debounce(onGetMore, 5000);

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            console.log('load more');
            onGetMoreDebounced();
          }
        });
      },
      {
        rootMargin: '100px',
        threshold: 0.1,
      },
    );
    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }
    return () => {
      observer.disconnect();
    };
  }, [onGetMore]);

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
                Item: item => {
                  //todo: wait for fix of types
                  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                  //@ts-ignore
                  return <ProductCard {...item} />;
                },
              },
            };
          }}
        </ListProductsBlock.GridLayout>
      </ListProductsBlock.Root>
      <div ref={loadMoreRef} className="fetch-more-block" />
    </div>
  );
};
