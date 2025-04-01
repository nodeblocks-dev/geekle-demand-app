import {AppMiddleware, AppState} from '../../types';
import {useHomePage} from './hook';
import {HomePage as HomeBasePage} from '../../pages/Home';

export const HomePage = (state: AppState, middleware: AppMiddleware) => {
  const {data: {attributes, products, onRedirect}} = useHomePage(state, middleware);
  
  return <HomeBasePage
    attributes={attributes}
    products={products}
    onRedirect={onRedirect}
  />
};
