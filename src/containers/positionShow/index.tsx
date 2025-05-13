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
  const {data} = usePositionShowPage(state, middleware);

  if (!data.product?.id) {
    return <LoadingScreen />;
  }

  if (data.product?.publication?.status !== 'ACTIVE') {
    middleware.redirect(routes.errorPage('notFound'));
    return null;
  }

  return <ApplicationPage {...data} />;
};
