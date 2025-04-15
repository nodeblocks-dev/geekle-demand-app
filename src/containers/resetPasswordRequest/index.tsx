import {ResetPasswordPage} from '../../pages/ResetPassword';
import {AppMiddleware, AppState} from '../../types/common';
import {useResetPasswordRequestPage} from './hook';

export const ResetPasswordRequestPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: {success: (message: string) => void; error: (message: string) => void},
) => {
  const {
    data: {onResetPassword},
  } = useResetPasswordRequestPage(state, middleware, toast);

  return <ResetPasswordPage onResetPassword={onResetPassword} />;
};
