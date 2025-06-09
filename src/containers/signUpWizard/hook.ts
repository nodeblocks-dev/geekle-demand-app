import {useState} from 'react';

import {successMessages} from '../../constants';
import {routes, SignUpWizardRoutes} from '../../routes';
import {AppMiddleware, AppState} from '../../types/common';
import {UpdateUser} from '../../types/user';
import {getErrorMessage} from '../../utils/common';
import {
  validateFurigana,
  validateName,
  validatePhoneNumber,
  validatePostalCode,
  ValidationResult,
} from '../../utils/validation';
import {validateAddress} from '../../utils/validation';
import {ResultRender} from '../types';
import {SignUpWizardData, SignupWizardValues} from './types';

const validateMap: Record<
  keyof Omit<SignupWizardValues['base-info'], 'PrefectureSelect'>,
  (value: string) => ValidationResult
> = {
  FuriganaInput: validateFurigana,
  NameInput: validateName,
  PostalCodeInput: validatePostalCode,
  CityInput: validateAddress,
  AddressInput: validateAddress,
  PhoneInput: validatePhoneNumber,
};

export const useSignUpWizardPage = (
  state: AppState,
  middleware: AppMiddleware,
  toast: {success: (message: string) => void; error: (message: string) => void},
): ResultRender<SignUpWizardData> => {
  const defaultBaseInfo = {
    NameInput: state.loggedInUser?.name === 'サインアップ中ユーザ' ? '' : (state.loggedInUser?.name ?? ''),
    FuriganaInput: state.loggedInUser?.customFields?.katakana_name ?? '',
    PostalCodeInput: state.loggedInUser?.postalCode ?? '',
    PrefectureSelect: state.loggedInUser?.addressLine1 ?? '',
    CityInput: state.loggedInUser?.addressLine2 ?? '',
    AddressInput: state.loggedInUser?.addressLine3 ?? '',
    PhoneInput: state.loggedInUser?.phoneNumber ?? '',
  };
  const page = state.signUpWizardPage as SignUpWizardData['page'];
  const search = new URLSearchParams(window.location.search);
  const isUpdate = search.get('update') === 'true';
  const initialStep = (search.get('initialStep') ?? undefined) as SignUpWizardData['initialStep'];

  const [baseInfo, setBaseInfo] = useState<SignupWizardValues['base-info']>(defaultBaseInfo);

  const [error, setError] = useState<{key: string; message: string}>({
    key: '',
    message: '',
  });

  const isShowProgressBar = !isUpdate || (isUpdate && page === 'skills') || page === 'experience';

  const isNotUpdated =
    isUpdate &&
    Object.entries(baseInfo).every(
      ([key, value]) => value === defaultBaseInfo[key as keyof SignupWizardValues['base-info']],
    );

  const validateField = ([key, value]: [string, string]) => {
    const validate = validateMap[key as keyof Omit<SignupWizardValues['base-info'], 'PrefectureSelect'>];
    const validationResult = validate(value);
    return validationResult.isValid;
  };

  const isFormValid = Object.entries(baseInfo)
    .filter(([key, value]) => value !== null && key in validateMap)
    .map(validateField)
    .every(val => val);

  const isBaseInfoNextButtonDisabled =
    page === 'base-info' &&
    (!isFormValid || Object.values(baseInfo).some(value => value === '' || value === null) || isNotUpdated);

  const onSubmit = (step: SignUpWizardRoutes) => {
    if (step === 'base-info') {
      return async (data: SignupWizardValues['base-info']) => {
        let error = {key: '', message: ''};
        const validationResults = Object.entries(validateMap).some(([key, validator]) => {
          const result = validator(data[key as keyof SignupWizardValues['base-info']]);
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
          name: data.NameInput,
          postalCode: data.PostalCodeInput,
          addressLine1: data.PrefectureSelect,
          addressLine2: data.CityInput,
          addressLine3: data.AddressInput,
          phoneNumber: data.PhoneInput,
          customFields: {
            ...state.loggedInUser?.customFields,
            katakana_name: data.FuriganaInput,
          },
        });
        if (!res) return;
        if (isUpdate) toast.success(successMessages.BASE_INFO_UPDATED);
        middleware.redirect(isUpdate ? routes.profile : routes.signUpWizard('experience', isUpdate));
      };
    }
    if (step === 'experience') {
      return async (data: SignupWizardValues['experience']) => {
        const res = await onUpdate({
          customFields: {
            ...state.loggedInUser?.customFields,
            years_experience: data,
          },
        });
        if (res) middleware.redirect(routes.signUpWizard('skills', isUpdate));
      };
    }
    if (step === 'skills') {
      return async (data: SignupWizardValues['skills']) => {
        const res = await onUpdate({
          customFields: {
            ...state.loggedInUser?.customFields,
            skills: data,
          },
        });
        if (!res) return;
        if (isUpdate) toast.success(successMessages.SKILLS_INFO_UPDATED);
        middleware.redirect(isUpdate ? routes.profile : routes.signUpWizard('salary', isUpdate));
      };
    }
    if (step === 'salary') {
      return async (data: SignupWizardValues['salary']) => {
        const res = await onUpdate({
          customFields: {
            ...state.loggedInUser?.customFields,
            compensation_type: data.compensation_type,
            compensation_amount: data.compensation_amount,
          },
        });
        if (!res) return;
        if (isUpdate) toast.success(successMessages.SALARY_INFO_UPDATED);
        middleware.redirect(isUpdate ? routes.profile : routes.page);
      };
    }
    return async () => {
      throw new Error('Invalid step');
    };
  };

  const onGoBack = () => {
    middleware.redirect(routes.profile);
  };

  const onUpdate = async (values: UpdateUser) => {
    const isComplete = values.customFields?.is_signup_wizard_complete;
    const res = await middleware.onUpdateUser({
      ...values,
      customFields: {
        ...values.customFields,
        ...(page === 'salary' ? {is_signup_wizard_complete: true} : {}),
        //adapter `rest` all values, so it should be nullefied
        years_experience: {
          ...state?.categories?.reduce((acc, category) => {
            return {
              ...acc,
              [category.name]: null,
            };
          }, {}),
          ...values.customFields?.years_experience,
        },
      } satisfies UpdateUser['customFields'],
    });
    if (res && page === 'salary' && !isComplete) {
      toast.success(successMessages.SIGNUP_WIZARD_SUCCESS);
    }
    if (!res) {
      toast.error(getErrorMessage(state.errors));
      return false;
    }
    return true;
  };

  const onBasicInformationChange = (
    setError: (name: keyof SignupWizardValues['base-info'], error: {message: string}) => void,
    getValues: () => SignupWizardValues['base-info'],
  ) => {
    const getChangingField = (
      currentValues: SignupWizardValues['base-info'],
      defaultValues: SignupWizardValues['base-info'],
    ) => {
      const changedField = Object.entries(currentValues).find(
        ([key, value]) => value !== defaultValues[key as keyof SignupWizardValues['base-info']],
      );
      return changedField?.[0];
    };

    const validateField = ([key, value]: [string, string]) => {
      const validate = validateMap[key as keyof Omit<SignupWizardValues['base-info'], 'PrefectureSelect'>];
      const validationResult = validate(value);

      let message = '';
      if (!validationResult.isValid) {
        message = validationResult.errorMessage ?? '';
      }
      const res = [key, message];

      return res;
    };

    const data = getValues();

    const previousData = {...baseInfo};

    setBaseInfo(data);

    const fieldName = getChangingField(data, previousData);
    const fieldValue = fieldName ? data[fieldName as keyof SignupWizardValues['base-info']] : null;

    if (fieldName && fieldName in validateMap) {
      const validationResult = validateField([fieldName, fieldValue || '']);
      setError(fieldName as keyof SignupWizardValues['base-info'], {message: validationResult[1]});
    }
  };

  return {
    type: 'render',
    data: {
      page,
      onRedirect: middleware.redirect,
      categories: state.categories || [],
      attributes: state.attributes || [],
      user: state.loggedInUser || undefined,
      defaultBaseInfo,
      error,
      isShowProgressBar,
      isBaseInfoNextButtonDisabled,
      onSubmit,
      onGoBack,
      isUpdate,
      onBasicInformationChange,
      initialStep,
    },
  };
};
