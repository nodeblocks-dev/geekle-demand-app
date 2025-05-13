import './styles.css';

import {Button, Select, Typography} from '@basaldev/blocks-frontend-framework';
import {BasicInformation} from '@nodeblocks/frontend-basic-information-block';

import {prefectures} from '../../constants';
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
  baseInfo,
  setBaseInfo,
  error,
  isShowProgressBar,
  isBaseInfoNextButtonDisabled,
  onSubmit,
  onGoBack,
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
          onChange={(_, getValues) => {
            //todo: fix type error
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            //@ts-ignore
            const values = getValues();
            delete values.PrefectureSelect;
            setBaseInfo(prev => ({...prev, ...values}));
          }}
          onSubmit={onSubmit('base-info')}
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
          defaultValues={baseInfo}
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
                      <Button onClick={onGoBack} width="full" fill="fill0">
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
                      defaultValue={baseInfo.PrefectureSelect}
                      placeholder="都道府県を選択"
                      onChange={value => setBaseInfo(prev => ({...prev, PrefectureSelect: value ?? ''}))}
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
      )}
      {page === 'experience' && (
        <ExperienceInformation
          categories={categories}
          onSubmit={onSubmit('experience')}
          onRedirect={onRedirect}
          experience={user?.customFields?.years_experience ?? {}}
          isUpdate={isUpdate}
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
