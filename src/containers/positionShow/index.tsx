import {ApplicationPage} from '../../components/ApplicationPage';
import {routes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';
import {LoadingScreen} from '../../ui-kit/LoadingScreen';
import {usePositionShowPage} from './hook';

export type PositionShowPageProps = {
  state: AppState;
  middleware: AppMiddleware;
};

export const PositionShowPage = ({state, middleware}: PositionShowPageProps) => {
  const {
    data: {product, isLoggedIn, onApply, onRedirect, productsCount, isUserApplied},
  } = usePositionShowPage(state, middleware);

  if (!product) {
    return <LoadingScreen />;
  }

  if (product?.publication?.status !== 'ACTIVE') {
    middleware.redirect(routes.errorPage('notFound'));
    return null;
  }

  return (
    <ApplicationPage
      product={product}
      isLoggedIn={isLoggedIn}
      onApply={onApply}
      onRedirect={onRedirect}
      productsCount={productsCount}
      isUserApplied={isUserApplied}
    />
  );
};
