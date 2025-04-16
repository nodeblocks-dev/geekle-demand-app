import './styles.css';

import {ProductCard, Typography} from '@basaldev/blocks-frontend-framework';
import {type api} from '@basaldev/blocks-frontend-sdk';
import * as ListProductsBlock from '@nodeblocks/frontend-list-products-block';

import {routes} from '../../routes';
import {ProductCustomFields} from '../../types/product';
import {formatProductListForHomePage} from '../../utils/productFormatter';

export type MyPageProps = {
  products: api.ProductResponse<ProductCustomFields>[];
  onRedirect: (url: string) => void;
};

export const MyPage = ({products, onRedirect}: MyPageProps) => {
  const data = formatProductListForHomePage(products, onRedirect);

  return (
    <div className="my-page-container">
      <div className="my-page-header">
        <Typography size="3XL" weight="bold" className="my-page-header-title">
          ステータス
        </Typography>
        <a href={routes.applications} className="my-page-header-item">
          <span className="material-symbols-outlined">front_hand</span>
          <Typography size="S" weight="bold">
            応募済み
          </Typography>
          <span className="material-symbols-outlined">keyboard_arrow_right</span>
        </a>
      </div>
      <div className="my-page-title">
        <Typography size="2XL" weight="bold">
          新着求人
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
    </div>
  );
};
