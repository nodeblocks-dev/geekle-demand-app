import {MyPage as MyBasePage} from '../../components/MyPage';
import {AppMiddleware, AppState} from '../../types/common';
import {useMyPage} from './hook';

export type MyPageProps = {
  state: AppState;
  middleware: AppMiddleware;
};

export const MyPage = ({state, middleware}: MyPageProps) => {
  const {
    data: {products, onRedirect},
  } = useMyPage(state, middleware);

  return <MyBasePage products={products} onRedirect={onRedirect} />;
};
