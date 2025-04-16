import {HomePage as HomeBasePage} from '../../components/Home';
import {AppMiddleware, AppState} from '../../types/common';
import {useHomePage} from './hook';

export type HomePageProps = {
  state: AppState;
  middleware: AppMiddleware;
};

export const HomePage = ({state, middleware}: HomePageProps) => {
  const {
    data: {attributes, products, onRedirect},
  } = useHomePage(state, middleware);

  return <HomeBasePage attributes={attributes} products={products} onRedirect={onRedirect} />;
};
