import './styles.css';

import {Button} from '@basaldev/blocks-frontend-framework';
import {ViewProduct} from '@nodeblocks/frontend-view-product-block';

import {fallbackImage} from '../../constants';
import {PositionShowData} from '../../containers/positionShow/types';
import {routes} from '../../routes';
import {formatProduct} from '../../utils/productFormatter';
import {CompanyBanner, CompanyBannerProps, JobApplyModal, JobApplySuccessModal, JobLoginModal} from './blocks';

export const ApplicationPage = ({
  product,
  onApply,
  isLoggedIn,
  onRedirect,
  productsCount,
  modal,
  isApplied,
  applicantName,
  handleSetModal,
}: PositionShowData) => {
  const productSections = formatProduct(product);

  const handleModalClose = () => {
    handleSetModal(undefined);
  };

  const handleModalApply = () => {
    if (!isLoggedIn) {
      handleSetModal('login');
      return;
    }
    if (isApplied) {
      return;
    }
    handleSetModal('apply');
  };

  const handleApply = async () => {
    await onApply(product);
    handleSetModal('success');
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
      <ViewProduct sections={productSections} key={'' + new Date().getTime()}>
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
        <Button size="XS" width="full" fill="fill" onClick={handleModalApply} isDisabled={isApplied}>
          {isApplied ? '応募済み' : '応募する'}
        </Button>
      </div>
      <JobApplyModal
        name={product?.name}
        open={modal === 'apply'}
        onApply={handleApply}
        onClose={handleModalClose}
        applicantName={applicantName}
      />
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
