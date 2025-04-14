import {useEffect} from 'react';

import {successMessages} from '../../constants';
import {Toast} from '../../types/common';

type EffectsProps = {
  toast: Toast;
};
export function Effects({toast}: EffectsProps) {
  const path = window?.location?.pathname || '';
  const success = toast.success;

  useEffect(() => {
    if (path.includes('settings/verify-change-email-success')) {
      success(successMessages.VERIFY_EMAIL_SUCCESS);
    }
  }, [success, path]);

  return <></>;
}
