import {UserUpdatePage as UserUpdateBasePage} from '../../components/UserUpdatePage';
import {AppMiddleware} from '../../types/common';
import {useUserUpdatePage} from './hook';

export type UserUpdatePageProps = {
  middleware: AppMiddleware;
};

export const UserUpdatePage = ({middleware}: UserUpdatePageProps) => {
  const {
    data: {onRedirect},
  } = useUserUpdatePage(middleware);

  return <UserUpdateBasePage onRedirect={onRedirect} />;
};
