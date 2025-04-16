import {useEffect, useRef} from 'react';

import {LoadingScreen} from '../../ui-kit/LoadingScreen';

type VerifyEmailSuccessProps = {
  onSuccess: () => void;
};

export const VerifyEmailSuccess = ({onSuccess}: VerifyEmailSuccessProps) => {
  const onSuccessRef = useRef(onSuccess);
  useEffect(() => {
    onSuccessRef.current();
  }, []);
  return <LoadingScreen />;
};
