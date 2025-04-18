import './styles.css';

import {Button} from '@basaldev/blocks-frontend-framework';
import {type api} from '@basaldev/blocks-frontend-sdk';
import {ViewProduct} from '@nodeblocks/frontend-view-product-block';
import {useEffect, useState} from 'react';

import {fallbackImage} from '../../constants';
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
  isUserApplied: boolean;
};

export const ApplicationPage = ({
  product,
  onApply,
  isLoggedIn,
  onRedirect,
  productsCount,
  isUserApplied,
}: ApplicationPageProps) => {
  const [modal, setModal] = useState<'apply' | 'login' | 'success' | undefined>(undefined);
  const [isApplied, setIsApplied] = useState(isUserApplied);

  useEffect(() => {
    setIsApplied(isUserApplied);
  }, [isUserApplied]);

  const productSections = formatProduct(product);

  console.log('productSections', productSections);

  const handleModalClose = () => {
    setModal(undefined);
  };

  const handleModalApply = () => {
    if (!isLoggedIn) {
      setModal('login');
      return;
    }
    if (isApplied) {
      return;
    }
    setModal('apply');
  };

  const handleApply = async () => {
    await onApply(product);
    setModal('success');
    setIsApplied(true);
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
                        <CompanyBanner
                          {...props}
                          productsCount={productsCount}
                          companyName={product?.organization?.name || ''}
                          logo={product?.organization?.logoImageUri || fallbackImage}
                        />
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
        <Button size="S" width="full" fill="fill" onClick={handleModalApply} isDisabled={isApplied}>
          {isApplied ? '応募済み' : '応募する'}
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
