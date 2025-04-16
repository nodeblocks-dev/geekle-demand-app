import './styles.css';

import cx from '../../utils/cx';

export type ProgressBarProps = {
  total: number;
  step: number;
  className?: string;
  label?: string;
};

export const ProgressBar = ({total, step, className, label}: ProgressBarProps) => {
  return (
    <div className="progress-bar-container">
      <div className={cx('progress-bar-wrapper', className)}>
        {label && <div className="progress-bar-end-label">{label}</div>}
        <div className="progress-bar" style={{width: `${(step / total) * 100}%`}}></div>
      </div>
    </div>
  );
};
