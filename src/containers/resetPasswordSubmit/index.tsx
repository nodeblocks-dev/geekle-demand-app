import {ResetPasswordSubmitPage as ResetPasswordSubmitBasePage} from '../../pages/ResetPasswordSubmit';
import {AppMiddleware, AppState} from '../../types/common';
import {useResetPasswordSubmitPage} from './hook';

export const ResetPasswordSubmitPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: {error: (message: string) => void},
) => {
  const {
    data: {onSubmitResetPassword},
  } = useResetPasswordSubmitPage(state, middleware, toast);

  return <ResetPasswordSubmitBasePage onSubmitResetPassword={onSubmitResetPassword} />;
};
