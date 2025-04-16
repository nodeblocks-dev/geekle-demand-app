import {CheckboxProps as BaseCheckboxProps} from '@nodeblocks/frontend-filter-list-block/dist/blocks';

type CheckboxProps = BaseCheckboxProps & {disabled: boolean};

export const Checkbox = ({child, checked, onChange, disabled}: CheckboxProps) => {
  const columnClass = child.columns ? `nbb-checkbox-columns-${child.columns}` : '';
  return (
    <label className={`nbb-checkbox nbb-checkbox-${child.groupName} ${columnClass}`}>
      <input
        type="checkbox"
        disabled={disabled}
        checked={checked ?? false}
        name={child.groupName}
        className="nbb-checkbox-input"
        onChange={e => {
          onChange({
            ...child,
            checked: e.target.checked,
          });
        }}
      />
      <span>{child.label}</span>
    </label>
  );
};
