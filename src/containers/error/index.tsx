import {ErrorPage as ErrorBasePage} from '../../pages/Error';
import {useErrorPage} from './hook';

export const ErrorPage = () => {
  const {
    data: {isBlocked},
  } = useErrorPage();
  return <ErrorBasePage isBlocked={isBlocked} />;
};
