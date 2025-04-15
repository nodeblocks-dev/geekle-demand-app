import {HomePage as HomeBasePage} from '../../pages/Home';
import {AppMiddleware, AppState} from '../../types/common';
import {useHomePage} from './hook';

export const HomePage = (state: AppState, middleware: AppMiddleware) => {
  const {
    data: {attributes, products, onRedirect},
  } = useHomePage(state, middleware);

  return <HomeBasePage attributes={attributes} products={products} onRedirect={onRedirect} />;
};
