import {ResetPasswordSuccessPage as ResetPasswordSuccessBasePage} from '../../pages/ResetPasswordSuccess';
import {AppMiddleware} from '../../types/common';
import {useResetPasswordSuccessPage} from './hook';

export const ResetPasswordSuccessPage = (middleware: AppMiddleware) => {
  const {
    data: {onRedirect},
  } = useResetPasswordSuccessPage(middleware);

  return <ResetPasswordSuccessBasePage onRedirect={onRedirect} />;
};
