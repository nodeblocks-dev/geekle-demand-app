import {CheckPrivacyAgreementProps} from '@nodeblocks/frontend-signup-block/dist/blocks';

import {Checkbox} from '../../ui-kit/checkbox';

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
