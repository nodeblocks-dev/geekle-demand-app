import {VerifyEmailSuccess} from '../../components/VerifyEmailSuccess';
import {Toast} from '../../types/common';
import {useVerifyEmailSuccessPage} from './hook';

export type VerifyEmailSuccessPageProps = {
  toast: Toast;
};

export const VerifyEmailSuccessPage = ({toast}: VerifyEmailSuccessPageProps) => {
  const {
    data: {onSuccess},
  } = useVerifyEmailSuccessPage(toast);

  return <VerifyEmailSuccess onSuccess={onSuccess} />;
};
