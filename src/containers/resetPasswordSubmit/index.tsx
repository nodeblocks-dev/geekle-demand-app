import {ResetPasswordSubmitPage as ResetPasswordSubmitBasePage} from '../../components/ResetPasswordSubmit';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {useResetPasswordSubmitPage} from './hook';

export type ResetPasswordSubmitPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
};

export const ResetPasswordSubmitPage = ({state, middleware, toast}: ResetPasswordSubmitPageProps) => {
  const {
    data: {onSubmitResetPassword},
  } = useResetPasswordSubmitPage(state, middleware, toast);

  return <ResetPasswordSubmitBasePage onSubmitResetPassword={onSubmitResetPassword} />;
};
