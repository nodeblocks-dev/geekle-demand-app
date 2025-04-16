import {ErrorPage as ErrorBasePage} from '../../pages/Error';
import {AppState} from '../../types/common';
import {useErrorPage} from './hook';

export const ErrorPage = (state: AppState) => {
  const {
    data: {isBlocked, redirectUrl},
  } = useErrorPage(state);
  return <ErrorBasePage isBlocked={isBlocked} redirectUrl={redirectUrl} />;
};
