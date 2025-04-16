import {LoadingScreen} from '../../components/LoadingScreen';
import {ApplicationPage} from '../../pages/ApplicationPage';
import {AppMiddleware, AppState} from '../../types/common';
import {usePositionShowPage} from './hook';

export const PositionShowPage = (state: AppState, middleware: AppMiddleware) => {
  const {
    data: {product, isLoggedIn, onApply, onRedirect, productsCount},
  } = usePositionShowPage(state, middleware);

  if (!product) {
    return <LoadingScreen />;
  }

  return (
    <ApplicationPage
      product={product}
      isLoggedIn={isLoggedIn}
      onApply={onApply}
      onRedirect={onRedirect}
      productsCount={productsCount}
    />
  );
};
