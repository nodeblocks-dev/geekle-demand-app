import './styles.css';

import {Button, Select, Typography} from '@basaldev/blocks-frontend-framework';
import {type api} from '@basaldev/blocks-frontend-sdk';
import {BasicInformation} from '@nodeblocks/frontend-basic-information-block';
import React, {useState} from 'react';

import {prefectures} from '../../constants';
import {routes, SignUpWizardRoutes} from '../../routes';
import {UpdateUser, UserCustomFields} from '../../types/user';
import {ProgressBar} from '../../ui-kit/ProgressBar';
import {
  validateAddress,
  validateName,
  validatePhoneNumber,
  validatePostalCode,
  ValidationResult,
} from '../../utils/validation/common';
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
    [key: string]: string | null;
  };
  skills: string[];
  salary: {
    compensation_type: string;
    compensation_amount: string;
  };
};

export type SignupWizardProps = {
  user?: api.UserResponse<UserCustomFields>;
  page: SignUpWizardRoutes;
  categories: api.CategoryResponse[];
  attributes: api.AttributeResponse[];
  isUpdate: boolean;
  onUpdate: (values: UpdateUser) => Promise<boolean>;
  onRedirect: (path: string) => void;
};

const stepsMap: Record<SignUpWizardRoutes, number> = {
  'base-info': 1,
  experience: 2,
  skills: 3,
  salary: 4,
};

const stepsMapUpdate: Partial<Record<SignUpWizardRoutes, number>> = {
  experience: 1,
  skills: 2,
  salary: 3,
};

const validateMap: Record<keyof SignupWizardValues['basic'], (value: string) => ValidationResult> = {
  FuriganaInput: validateName,
  NameInput: validateName,
  PostalCodeInput: validatePostalCode,
  PrefectureSelect: validateAddress,
  CityInput: validateAddress,
  AddressInput: validateAddress,
  PhoneInput: validatePhoneNumber,
};

export function SignupWizard({onUpdate, user, page, onRedirect, categories, attributes, isUpdate}: SignupWizardProps) {
  const [error, setError] = useState<{key: string; message: string}>({
    key: '',
    message: '',
  });

  const defaultValues = {
    NameInput: user?.name === 'サインアップ中ユーザ' ? '' : (user?.name ?? ''),
    FuriganaInput: user?.customFields?.katakana_name ?? '',
    PostalCodeInput: user?.postalCode ?? '',
    PrefectureSelect: user?.addressLine1 ?? '',
    CityInput: user?.addressLine2 ?? '',
    AddressInput: user?.addressLine3 ?? '',
    PhoneInput: user?.phoneNumber ?? '',
  };

  const [inputValues, setInputValues] = useState<SignupWizardValues['basic']>(defaultValues);

  const onSubmitBasicInfo = async (data: unknown) => {
    const values = data as SignupWizardValues['basic'];

    let error = {key: '', message: ''};
    const validationResults = Object.entries(validateMap).some(([key, validator]) => {
      const result = validator(values[key as keyof SignupWizardValues['basic']]);
      if (!result.isValid) {
        error = {key, message: result.errorMessage ?? ''};
      }
      return !result.isValid;
    });

    if (validationResults) {
      setError(error);
      return;
    }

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
    if (res) {
      if (isUpdate) {
        onRedirect(routes.profile);
        return;
      }
      onRedirect(routes.signUpWizard('experience', isUpdate));
    }
  };

  const onSubmitExperienceInfo = async (data: SignupWizardValues['experience']) => {
    const res = await onUpdate({
      customFields: {
        ...user?.customFields,
        years_experience: data,
      },
    });
    if (res) onRedirect(routes.signUpWizard('skills', isUpdate));
  };

  const onSubmitSkillsInfo = async (data: SignupWizardValues['skills']) => {
    const res = await onUpdate({
      customFields: {
        ...user?.customFields,
        skills: data,
      },
    });
    if (res) {
      if (isUpdate) {
        onRedirect(routes.profile);
        return;
      }
      onRedirect(routes.signUpWizard('salary', isUpdate));
    }
  };

  const onSubmitSalaryInfo = async (data: SignupWizardValues['salary']) => {
    const res = await onUpdate({
      customFields: {
        ...user?.customFields,
        compensation_type: data.compensation_type,
        compensation_amount: data.compensation_amount,
      },
    });
    if (res) {
      if (isUpdate) {
        onRedirect(routes.profile);
        return;
      }
      onRedirect(routes.page);
    }
  };

  const onGoBackToProfile = () => {
    onRedirect(routes.profile);
  };

  const isShowProgressBar = !isUpdate || (isUpdate && page === 'skills') || page === 'experience';

  const isNotUpdated =
    isUpdate &&
    Object.entries(inputValues).every(
      ([key, value]) => value === defaultValues[key as keyof SignupWizardValues['basic']],
    );

  const isBaseInfoNextButtonDisabled =
    page === 'base-info' && (Object.values(inputValues).some(value => value === '') || isNotUpdated);

  return (
    <div className="signup-wizard-container">
      {isShowProgressBar && (
        <div className="signup-wizard-progress-bar-container">
          <ProgressBar
            total={Object.keys(isUpdate ? stepsMapUpdate : stepsMap).length}
            step={isUpdate ? (stepsMapUpdate[page] ?? 0) : stepsMap[page]}
            label="完了"
          />
        </div>
      )}
      {page === 'base-info' && (
        <React.Fragment>
          <BasicInformation
            title="基本情報"
            onInvalid={() => {}}
            onChange={(_, getValues) => {
              // todo: fix type error
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-expect-error
              setInputValues(getValues());
            }}
            onSubmit={onSubmitBasicInfo}
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-expect-error
            inputs={{
              FuriganaInput: {
                label: 'フリガナ',
                name: 'FuriganaInput',
                required: true,
                placeholder: 'フリガナを入力',
              },
            }}
            defaultValues={defaultValues}
            submitLabel={isUpdate ? '保存' : '次へ'}
          >
            {({defaultBlocks, control}) => {
              return {
                blocks: {
                  ...defaultBlocks.blocks,
                  SubmitButton: () => (
                    <div className="signup-wizard-button-container">
                      {error.message && <Typography color="error">{error.message}</Typography>}
                      <Button type="submit" width="full" fill="fill" isDisabled={isBaseInfoNextButtonDisabled}>
                        {isUpdate ? '保存' : '次へ'}
                      </Button>
                      {isUpdate && (
                        <Button onClick={onGoBackToProfile} width="full" fill="fill0">
                          戻る
                        </Button>
                      )}
                    </div>
                  ),
                  PrefectureCustomSelect: () => (
                    <div className="prefecture-custom-select">
                      <Select
                        label="都道府県"
                        name="PrefectureSelect"
                        isRequired={true}
                        selectOptionValues={prefectures}
                        defaultValue={inputValues.PrefectureSelect}
                        placeholder="都道府県を選択"
                        onChange={value => setInputValues(prev => ({...prev, PrefectureSelect: value ?? ''}))}
                      />
                    </div>
                  ),
                },
                control,
                inputOrder: [
                  'NameInput',
                  'FuriganaInput',
                  'PostalCodeInput',
                  'PrefectureCustomSelect',
                  'CityInput',
                  'AddressInput',
                  'PhoneInput',
                ],
              };
            }}
          </BasicInformation>
        </React.Fragment>
      )}
      {page === 'experience' && (
        <ExperienceInformation
          categories={categories}
          onSubmit={onSubmitExperienceInfo}
          onRedirect={onRedirect}
          experience={user?.customFields?.years_experience ?? {}}
          isUpdate={isUpdate}
        />
      )}
      {page === 'skills' && (
        <SkillsInformation
          experience={user?.customFields?.years_experience ?? {}}
          attributes={attributes}
          onSubmit={onSubmitSkillsInfo}
          onRedirect={onRedirect}
          skills={user?.customFields?.skills ?? []}
          isUpdate={isUpdate}
        />
      )}
      {page === 'salary' && (
        <SalaryInformation
          onSubmit={onSubmitSalaryInfo}
          onRedirect={onRedirect}
          amount={user?.customFields?.compensation_amount ?? ''}
          type={user?.customFields?.compensation_type ?? ''}
          isUpdate={isUpdate}
        />
      )}
    </div>
  );
}
