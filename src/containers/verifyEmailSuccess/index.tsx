import {VerifyEmailSuccess} from '../../pages/VerifyEmailSuccess';
import {useVerifyEmailSuccessPage} from './hook';

export const VerifyEmailSuccessPage = (toast: {success: (message: string) => void}) => {
  const {
    data: {onSuccess},
  } = useVerifyEmailSuccessPage(toast);

  return <VerifyEmailSuccess onSuccess={onSuccess} />;
};
