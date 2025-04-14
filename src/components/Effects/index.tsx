import {useEffect} from 'react';
import {toast} from 'react-toastify';

import {successMessages} from '../../constants';

export function Effects() {
  useEffect(() => {
    if (window && window.location.pathname.includes('settings/verify-change-email-success')) {
      toast.success(successMessages.VERIFY_EMAIL_SUCCESS);
    }
  }, []);

  return <></>;
}
