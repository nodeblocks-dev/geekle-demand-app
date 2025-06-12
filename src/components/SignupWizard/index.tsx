import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';
import {BasicInformation} from '@nodeblocks/frontend-basic-information-block';

import {SignUpWizardData} from '../../containers/signUpWizard/types';
import {SignUpWizardRoutes} from '../../routes';
import {ProgressBar} from '../../ui-kit/ProgressBar';
import {ExperienceInformation, SalaryInformation, SkillsInformation} from './blocks';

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

export function SignupWizard({
  user,
  page,
  onRedirect,
  categories,
  attributes,
  isUpdate,
  defaultBaseInfo,
  error,
  isShowProgressBar,
  isBaseInfoNextButtonDisabled,
  onSubmit,
  onGoBack,
  onBasicInformationChange,
  initialStep,
}: SignUpWizardData) {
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
        <BasicInformation
          title="基本情報"
          onInvalid={() => {}}
          onChange={onBasicInformationChange}
          onSubmit={onSubmit('base-info')}
          defaultValues={defaultBaseInfo}
        >
          {({
            defaultBlocks: {furiganaInput, submitButton, postalCodeInput, phoneInput, ...defaultBlocks},
            defaultBlockOrder,
          }) => {
            return {
              blockOrder: defaultBlockOrder,
              blocks: {
                ...defaultBlocks,
                submitButton: (
                  <div className="signup-wizard-button-container">
                    {error.message && <Typography color="error">{error.message}</Typography>}
                    <Button
                      {...submitButton.props}
                      type="submit"
                      width="full"
                      fill="fill"
                      isDisabled={isBaseInfoNextButtonDisabled}
                    >
                      {isUpdate ? '保存' : '次へ'}
                    </Button>
                    {isUpdate && (
                      <Button {...submitButton.props} onClick={onGoBack} width="full" fill="fill0">
                        戻る
                      </Button>
                    )}
                  </div>
                ),
                furiganaInput: {
                  ...furiganaInput,
                  props: {
                    ...furiganaInput.props,
                    label: 'フリガナ',
                    name: 'FuriganaInput',
                    required: true,
                    placeholder: 'フリガナを入力',
                  },
                },
                postalCodeInput: {
                  ...postalCodeInput,
                  props: {
                    ...postalCodeInput.props,
                    inputMode: 'numeric',
                  },
                },
                phoneInput: {
                  ...phoneInput,
                  props: {
                    ...phoneInput.props,
                    inputMode: 'numeric',
                  },
                },
              },
            };
          }}
        </BasicInformation>
      )}
      {page === 'experience' && (
        <ExperienceInformation
          categories={categories}
          onSubmit={onSubmit('experience')}
          onRedirect={onRedirect}
          experience={user?.customFields?.years_experience ?? {}}
          isUpdate={isUpdate}
          initialStep={initialStep}
        />
      )}
      {page === 'skills' && (
        <SkillsInformation
          experience={user?.customFields?.years_experience ?? {}}
          attributes={attributes}
          onSubmit={onSubmit('skills')}
          onRedirect={onRedirect}
          skills={user?.customFields?.skills ?? []}
          isUpdate={isUpdate}
        />
      )}
      {page === 'salary' && (
        <SalaryInformation
          onSubmit={onSubmit('salary')}
          onRedirect={onRedirect}
          amount={user?.customFields?.compensation_amount ?? ''}
          type={user?.customFields?.compensation_type ?? ''}
          isUpdate={isUpdate}
        />
      )}
    </div>
  );
}
