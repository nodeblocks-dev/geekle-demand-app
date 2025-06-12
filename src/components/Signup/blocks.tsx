import {Checkbox} from '../../ui-kit/Checkbox';

type CheckPrivacyAgreementProps = {
  label?: React.ReactNode;
  name?: string;
  message?: React.ReactNode;
};

type CheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
};
export const CheckPrivacyAgreement: React.FC<CheckPrivacyAgreementProps & CheckboxProps> = (
  props: CheckPrivacyAgreementProps & CheckboxProps,
) => {
  return <Checkbox {...props} />;
};
export const CheckUserAgreement: React.FC<CheckPrivacyAgreementProps & CheckboxProps> = (
  props: CheckPrivacyAgreementProps & CheckboxProps,
) => {
  return <Checkbox {...props} />;
};
