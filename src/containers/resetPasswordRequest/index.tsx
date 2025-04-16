import {ResetPasswordPage} from '../../components/ResetPassword';
import {AppMiddleware, AppState, Toast} from '../../types/common';
import {useResetPasswordRequestPage} from './hook';

export type ResetPasswordRequestPageProps = {
  state: AppState;
  middleware: AppMiddleware;
  toast: Toast;
};

export const ResetPasswordRequestPage = ({state, middleware, toast}: ResetPasswordRequestPageProps) => {
  const {
    data: {onResetPassword},
  } = useResetPasswordRequestPage(state, middleware, toast);

  return <ResetPasswordPage onResetPassword={onResetPassword} />;
};
