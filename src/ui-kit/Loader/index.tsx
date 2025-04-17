import './styles.css';

import {Icon} from '@basaldev/blocks-frontend-framework';

import cx from '../../utils/cx';

export type LoaderProps = {
  className?: string;
};

export const Loader = ({className}: LoaderProps) => {
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  //@ts-ignore
  return <Icon className={cx('loader', className)} iconSize="extra-large" color="primary" icon="progress_activity" />;
};
