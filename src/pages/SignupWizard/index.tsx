import './styles.css';

import {api} from '@basaldev/blocks-frontend-sdk';
import {BasicInformation} from '@nodeblocks/frontend-basic-information-block';

import {ProgressBar} from '../../components/ProgressBar';
import {routes, SignUpWizardRoutes} from '../../routes';
import {UpdateUser, UserCustomFields} from '../../types/user';
import {ExperienceInformation, SalaryInformation, SkillsInformation} from './blocks';

export type SignupWizardValues = {
  basic: {
    NameInput: string;
    FuriganaInput: string;
    PostalCodeInput: string;
    PrefectureSelect: string;
    CityInput: string;
    AddressInput: string;
    PhoneInput: string;
  };
  experience: {
    [key: string]: string;
  };
  skills: string[];
  salary: {
    compensation_type: string;
    compensation_amount: string;
  };
};

export type SignupWizardProps = {
  onUpdate: (values: UpdateUser) => Promise<boolean>;
  user?: api.UserResponse<UserCustomFields>;
  page: SignUpWizardRoutes;
  onRedirect: (path: string) => void;
  categories: api.CategoryResponse[];
  attributes: api.AttributeResponse[];
};

const stepsMap: Record<SignUpWizardRoutes, number> = {
  'base-info': 1,
  experience: 2,
  skills: 3,
  salary: 4,
};

export function SignupWizard({onUpdate, user, page, onRedirect, categories, attributes}: SignupWizardProps) {
  const onSubmitBasicInfo = async (data: unknown) => {
    const values = data as SignupWizardValues['basic'];
    const res = await onUpdate({
      name: values.NameInput,
      postalCode: values.PostalCodeInput,
      addressLine1: values.PrefectureSelect,
      addressLine2: values.CityInput,
      addressLine3: values.AddressInput,
      phoneNumber: values.PhoneInput,
      customFields: {
        ...user?.customFields,
        katakana_name: values.FuriganaInput,
      },
    });
    if (res) onRedirect(routes.signUpWizard('experience'));
  };

  const onSubmitExperienceInfo = async (data: SignupWizardValues['experience']) => {
    const res = await onUpdate({
      customFields: {
        ...user?.customFields,
        years_experience: data,
      },
    });
    if (res) onRedirect(routes.signUpWizard('skills'));
  };

  const onSubmitSkillsInfo = async (data: SignupWizardValues['skills']) => {
    const res = await onUpdate({
      customFields: {
        ...user?.customFields,
        skills: data,
      },
    });
    if (res) onRedirect(routes.signUpWizard('salary'));
  };

  const onSubmitSalaryInfo = async (data: SignupWizardValues['salary']) => {
    const res = await onUpdate({
      customFields: {
        ...user?.customFields,
        compensation_type: data.compensation_type,
        compensation_amount: data.compensation_amount,
      },
    });
    if (res) onRedirect(routes.page);
  };

  return (
    <div className="signup-wizard-container">
      <div className="signup-wizard-progress-bar-container">
        <ProgressBar total={Object.keys(stepsMap).length} step={stepsMap[page]} label="完了" />
      </div>
      {page === 'base-info' && (
        <BasicInformation
          title="基本情報"
          onInvalid={() => {}}
          onChange={() => {}}
          onSubmit={onSubmitBasicInfo}
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-expect-error
          inputs={{
            FuriganaInput: {
              label: 'カタカナÍ',
              name: 'FuriganaInput',
              required: true,
            },
          }}
          defaultValues={{
            NameInput: user?.name ?? '',
            FuriganaInput: user?.customFields?.katakana_name ?? '',
            PostalCodeInput: user?.postalCode ?? '',
            PrefectureSelect: user?.addressLine1 ?? '',
            CityInput: user?.addressLine2 ?? '',
            AddressInput: user?.addressLine3 ?? '',
            PhoneInput: user?.phoneNumber ?? '',
          }}
        />
      )}
      {page === 'experience' && (
        <ExperienceInformation categories={categories} onSubmit={onSubmitExperienceInfo} onRedirect={onRedirect} />
      )}
      {page === 'skills' && (
        <SkillsInformation
          experience={user?.customFields?.years_experience ?? {}}
          attributes={attributes}
          onSubmit={onSubmitSkillsInfo}
          onRedirect={onRedirect}
        />
      )}
      {page === 'salary' && <SalaryInformation onSubmit={onSubmitSalaryInfo} onRedirect={onRedirect} />}
    </div>
  );
}
