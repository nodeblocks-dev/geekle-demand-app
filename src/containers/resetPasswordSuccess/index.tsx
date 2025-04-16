import {ResetPasswordSuccessPage as ResetPasswordSuccessBasePage} from '../../components/ResetPasswordSuccess';
import {AppMiddleware} from '../../types/common';
import {useResetPasswordSuccessPage} from './hook';

export type ResetPasswordSuccessPageProps = {
  middleware: AppMiddleware;
};

export const ResetPasswordSuccessPage = ({middleware}: ResetPasswordSuccessPageProps) => {
  const {
    data: {onRedirect},
  } = useResetPasswordSuccessPage(middleware);

  return <ResetPasswordSuccessBasePage onRedirect={onRedirect} />;
};
