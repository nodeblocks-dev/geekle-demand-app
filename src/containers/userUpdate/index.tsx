import {UserUpdatePage as UserUpdateBasePage} from '../../pages/UserUpdatePage';
import {AppMiddleware} from '../../types/common';
import {useUserUpdatePage} from './hook';

export const UserUpdatePage = (middleware: AppMiddleware) => {
  const {
    data: {onRedirect},
  } = useUserUpdatePage(middleware);

  return <UserUpdateBasePage onRedirect={onRedirect} />;
};
