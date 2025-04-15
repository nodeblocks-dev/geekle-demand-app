import {MyPage as MyBasePage} from '../../pages/MyPage';
import {AppMiddleware, AppState} from '../../types/common';
import {useMyPage} from './hook';

export const MyPage = (state: AppState, middleware: AppMiddleware) => {
  const {
    data: {products, onRedirect},
  } = useMyPage(state, middleware);

  return <MyBasePage products={products} onRedirect={onRedirect} />;
};
