import './styles.css';

import {Button} from '@basaldev/blocks-frontend-framework';
import {type api} from '@basaldev/blocks-frontend-sdk';
import {ViewProduct} from '@nodeblocks/frontend-view-product-block';
import {useState} from 'react';

import {routes} from '../../routes';
import {ProductCustomFields} from '../../types/product';
import {formatProduct} from '../../utils/productFormatter';
import {CompanyBanner, CompanyBannerProps, JobApplyModal, JobApplySuccessModal, JobLoginModal} from './blocks';

export type ApplicationPageProps = {
  product: api.ProductResponse<ProductCustomFields>;
  isLoggedIn: boolean;
  onApply: (product: api.ProductResponse<ProductCustomFields>) => Promise<void>;
  onRedirect: (url: string) => void;
  productsCount: number;
};

export const ApplicationPage = ({product, onApply, isLoggedIn, onRedirect, productsCount}: ApplicationPageProps) => {
  const [modal, setModal] = useState<'apply' | 'login' | 'success' | undefined>(undefined);
  const productSections = formatProduct(product);

  const handleModalClose = () => {
    setModal(undefined);
  };

  const handleModalApply = () => {
    if (!isLoggedIn) {
      setModal('login');
      return;
    }
    setModal('apply');
  };

  const handleApply = async () => {
    await onApply(product);
    setModal('success');
  };

  //   const handleInterested = () => {
  //     if (!isLoggedIn) {
  //       setModal('login');
  //       return;
  //     }
  //     onInterested();
  //   };

  const onSignUpRedirect = () => {
    onRedirect(routes.signUp);
  };

  const onLoginRedirect = () => {
    onRedirect(routes.loginWithUrl(routes.positionId(product.id)));
  };

  return (
    <div className="application-page-container">
      <ViewProduct sections={productSections}>
        {({defaultBlocks: {Content, ...defaultBlocksRest}}) => {
          return {
            blocks: {
              ...defaultBlocksRest,
              // eslint-disable-next-line @typescript-eslint/no-unused-vars
              Content: ({defaultBlocks: {CompanyBanner: _, ...contentBlocksRest}, ...rest}) => {
                return (
                  <Content
                    {...rest}
                    defaultBlocks={{
                      ...contentBlocksRest,
                      CompanyBanner: (props: CompanyBannerProps) => (
                        <CompanyBanner {...props} productsCount={productsCount} />
                      ),
                    }}
                  />
                );
              },
            },
          };
        }}
      </ViewProduct>
      <div className="application-page-footer">
        {/* <Button size="S" width="full" onClick={handleInterested}>
          興味あり
        </Button> */}
        <Button size="S" width="full" fill="fill" onClick={handleModalApply}>
          応募する
        </Button>
      </div>
      <JobApplyModal name={product?.name} open={modal === 'apply'} onApply={handleApply} onClose={handleModalClose} />
      <JobLoginModal
        open={modal === 'login'}
        onClose={handleModalClose}
        onLoginRedirect={onLoginRedirect}
        onSignUpRedirect={onSignUpRedirect}
      />
      <JobApplySuccessModal open={modal === 'success'} onClose={handleModalClose} />
    </div>
  );
};
