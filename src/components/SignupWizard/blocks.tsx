import {Button, CheckboxField, Select, Typography} from '@basaldev/blocks-frontend-framework';
import {type api} from '@basaldev/blocks-frontend-sdk';
import React, {useState} from 'react';

import {compensationAmountValues, compensationTypeValues, validationErrors, years_experience} from '../../constants';
import {SignupWizardValues} from '../../containers/signUpWizard/types';
import {routes} from '../../routes';
import {translations} from '../../translations';

export type BasicInformationProps = {
  onSubmit: (data: SignupWizardValues['experience']) => void;
  onRedirect: (path: string) => void;
  categories: api.CategoryResponse[];
  experience: SignupWizardValues['experience'];
  isUpdate?: boolean;
  initialStep?: 'experience' | 'years';
};

export const ExperienceInformation = ({
  onRedirect,
  onSubmit,
  categories,
  experience,
  isUpdate,
  initialStep = 'experience',
}: BasicInformationProps) => {
  const defaultExperience = Object.keys(experience).filter(key => experience[key]);

  const [step, setStep] = useState<typeof initialStep>(initialStep);
  const [selectedAttributes, setSelectedAttributes] = useState<string[]>(defaultExperience);
  const [years, setYears] = useState<Record<string, string | null>>(experience);
  const [isFormChanged, setIsFormChanged] = useState<boolean>(false);

  const handleSelect = (value: string | null, name?: string) => {
    if (!value || !name) return;
    setYears(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const onBack = () => {
    if (isUpdate && step === 'experience') {
      onRedirect(routes.profile);
      return;
    }
    if (step === 'years') {
      setStep('experience');
    } else {
      onRedirect(routes.signUpWizard('base-info'));
    }
  };

  const onNext = () => {
    if (step === 'experience') {
      setStep('years');
    } else {
      const filteredYears = Object.keys(years).reduce(
        (acc, key) => ({
          ...acc,
          [key]: selectedAttributes.includes(key) ? years[key] : null,
        }),
        {},
      );
      onSubmit(filteredYears);
    }
  };

  const isDisabled =
    step === 'experience' ? !selectedAttributes.length : selectedAttributes.some(attribute => !years[attribute]);

  const displayError = isDisabled && isFormChanged;

  return (
    <div className="experience-information-container">
      <Typography className="experience-information-title" weight="bold" size="2XL">
        {step === 'experience' ? '職種' : '経験年数'}
      </Typography>
      <Typography className="experience-information-subtitle" weight="bold" size="S">
        {step === 'experience' ? 'ご自身の職種を選択してください' : 'それぞれのスキルの経験年数を選択してください'}
      </Typography>
      <div className="experience-information-form">
        {step === 'experience' && (
          <CheckboxField
            label="役割"
            fill={'fill'}
            onChange={value => {
              setSelectedAttributes(value);
              if (!isFormChanged) setIsFormChanged(true);
            }}
            items={categories?.map(attr => ({
              key: attr.name,
              label: translations.categories[attr.name as keyof typeof translations.categories],
            }))}
            value={selectedAttributes}
            errorText={(displayError && validationErrors.SELECTED_OPTION_REQUIRED) || ''}
          />
        )}
        {step === 'years' && (
          <React.Fragment>
            {selectedAttributes.map(attr => (
              <Select
                key={attr}
                label={translations.categories[attr as keyof typeof translations.categories]}
                placeholder="経験年数を選択"
                name={attr}
                onChange={handleSelect}
                value={years[attr]}
                selectOptionValues={years_experience}
              />
            ))}
          </React.Fragment>
        )}
        <div className="signup-wizard-button-container">
          <Button isDisabled={isDisabled} fill="fill" width="full" onClick={onNext}>
            次へ
          </Button>
          <Button fill="fill0" width="full" onClick={onBack}>
            戻る
          </Button>
        </div>
      </div>
    </div>
  );
};

export type SkillsInformationProps = {
  onSubmit: (data: SignupWizardValues['skills']) => void;
  onRedirect: (path: string) => void;
  attributes: api.AttributeResponse[];
  experience: SignupWizardValues['experience'];
  skills: SignupWizardValues['skills'];
  isUpdate?: boolean;
};

export const SkillsInformation = ({
  onSubmit,
  onRedirect,
  experience,
  attributes,
  skills,
  isUpdate,
}: SkillsInformationProps) => {
  const experienceYears = Object.keys(experience).filter(key => experience[key]);
  const attr = attributes?.[0];
  const [isFormChanged, setIsFormChanged] = useState<boolean>(false);

  const skillsByExperience = attr.items?.reduce(
    (acc, item) => {
      const group = attr?.itemGroups?.find(
        group => group.key === item.groupName && group.categoryIds?.find(id => experienceYears.includes(id)),
      );

      if (group) {
        if (!acc[group.key]) {
          acc[group.key] = [];
        }
        acc[group.key].push(item);
      }
      return acc;
    },
    {} as Record<string, typeof attr.items>,
  );

  const experienceKeys = Object.keys(skillsByExperience || {});

  const [step, setStep] = useState(experienceKeys[0]);

  const [selectedSkills, setSelectedSkills] = useState<string[]>(skills);

  const onNext = () => {
    if (isFormChanged) setIsFormChanged(false);
    if (experienceKeys.indexOf(step) === experienceKeys.length - 1) {
      onSubmit(selectedSkills);
    } else {
      setStep(experienceKeys[experienceKeys.indexOf(step) + 1]);
    }
  };

  const onBack = () => {
    if (experienceKeys.indexOf(step) === 0) {
      onRedirect(`${routes.signUpWizard('experience')}?initialStep=${'years'}${isUpdate ? '&update=true' : ''}`);
    } else {
      setStep(experienceKeys[experienceKeys.indexOf(step) - 1]);
    }
  };

  const isDisabled =
    !selectedSkills.length || !skillsByExperience?.[step]?.find(item => selectedSkills.includes(item?.key));

  const displayError = isDisabled && isFormChanged;

  return (
    <div className="skills-information-container">
      <Typography className="experience-information-title" weight="bold" size="2XL">
        スキル ({translations.skillGroups[step as keyof typeof translations.skillGroups]})
      </Typography>
      <Typography className="experience-information-subtitle" weight="bold" size="S">
        お持ちのスキルを選択してください
      </Typography>
      <div className="skills-information-form">
        <CheckboxField
          label={translations.skills[step as keyof typeof translations.categories]}
          cols={2}
          fill={'fill'}
          onChange={value => {
            setSelectedSkills(value);
            if (!isFormChanged) setIsFormChanged(true);
          }}
          items={
            skillsByExperience?.[step]?.map(attr => ({
              key: attr.key,
              label: attr.value,
            })) ?? []
          }
          value={selectedSkills}
          errorText={(displayError && validationErrors.SELECTED_OPTION_REQUIRED) || ''}
        />
        <div className="signup-wizard-button-container">
          <Button isDisabled={isDisabled} fill="fill" width="full" onClick={onNext}>
            {isUpdate && experienceKeys.indexOf(step) === experienceKeys.length - 1 ? '完了' : '次へ'}
          </Button>
          <Button fill="fill0" width="full" onClick={onBack}>
            戻る
          </Button>
        </div>
      </div>
    </div>
  );
};

export type SalaryInformationProps = {
  onSubmit: (data: SignupWizardValues['salary']) => void;
  onRedirect: (path: string) => void;
  type: string;
  amount: string;
  isUpdate: boolean;
};

export const SalaryInformation = ({onSubmit, onRedirect, type, amount, isUpdate}: SalaryInformationProps) => {
  const [compensationType, setCompensationType] = useState<string>(type);
  const [compensationAmount, setCompensationAmount] = useState<string>(amount);

  const onNext = () => {
    onSubmit({compensation_type: compensationType, compensation_amount: compensationAmount});
  };

  const onBack = () => {
    if (isUpdate) {
      onRedirect(routes.profile);
    } else {
      onRedirect(routes.signUpWizard('skills'));
    }
  };

  const handleCompensationTypeChange = (value: string | null) => {
    setCompensationType(value ?? '');
    setCompensationAmount('');
  };

  const handleCompensationAmountChange = (value: string | null) => {
    setCompensationAmount(value ?? '');
  };

  const isSubmitDisabled = !compensationType || !compensationAmount;

  return (
    <div className="salary-information-container">
      <Typography className="salary-information-title" weight="bold" size="2XL">
        希望報酬
      </Typography>
      <div className="salary-information-form">
        <Select
          label="希望報酬タイプ"
          isRequired
          name="compensation_type"
          selectOptionValues={compensationTypeValues}
          onChange={handleCompensationTypeChange}
          value={compensationType}
        />
        <Select
          isDisabled={!compensationType}
          label="希望報酬"
          isRequired
          name="compensation_amount"
          selectOptionValues={
            !compensationType ? [] : compensationAmountValues[compensationType as keyof typeof compensationAmountValues]
          }
          onChange={handleCompensationAmountChange}
          value={compensationAmount}
        />
        <div className="signup-wizard-button-container">
          <Button fill="fill" width="full" onClick={onNext} isDisabled={isSubmitDisabled}>
            {isUpdate ? '完了' : '次へ'}
          </Button>
          <Button fill="fill0" width="full" onClick={onBack}>
            戻る
          </Button>
        </div>
      </div>
    </div>
  );
};
