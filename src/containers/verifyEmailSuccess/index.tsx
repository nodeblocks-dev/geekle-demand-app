import {LoadingScreen} from '../../components/LoadingScreen';
import {useVerifyEmailSuccessPage} from './hook';

export const VerifyEmailSuccessPage = (toast: {success: (message: string) => void}) => {
  const {
    data: {onSuccess},
  } = useVerifyEmailSuccessPage(toast);

  onSuccess();
  return <LoadingScreen />;
};
