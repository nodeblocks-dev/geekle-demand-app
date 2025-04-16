import {useId} from 'react';

type CheckboxProps = {
  classes?: {[k: string]: string};
  isDisabled?: boolean;
  label?: React.ReactNode;
  name?: string;
  onChange?: (value: boolean, name?: string) => void;
  value?: boolean;
  message?: React.ReactNode;
  showMessage?: boolean;
  checked?: boolean;
};

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  classes,
  message,
  name = '',
  isDisabled = false,
  showMessage = true,
  checked,
  onChange,
}) => {
  const rid = useId();
  const unitname = `${rid}-${name}`;

  return (
    <div className={'nbb-checkbox col'}>
      <label htmlFor={unitname} className={`label ${classes?.checkboxLabel}`}>
        <input
          id={unitname}
          name={name}
          className={`input ${classes?.input}`}
          type="checkbox"
          disabled={isDisabled}
          checked={checked}
          onChange={e => onChange?.(e.target.checked)}
        />
        {label}
      </label>
      {showMessage && <div className={'message'}>{message}</div>}
    </div>
  );
};
