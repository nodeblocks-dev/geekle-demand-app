import {SignUpWizardRoutes} from '../../routes';
import {Attribute, Category} from '../../types/common';
import {CustomUser} from '../../types/user';

export type SignupWizardValues = {
  'base-info': {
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

export type SignUpWizardData = {
  onRedirect: (url: string) => void;
  categories: Category[];
  attributes: Attribute[];
  page: SignUpWizardRoutes;
  isUpdate: boolean;
  user?: CustomUser;
  defaultBaseInfo: SignupWizardValues['base-info'];
  error: {key: string; message: string};
  isShowProgressBar: boolean;
  isBaseInfoNextButtonDisabled: boolean;
  //todo: fix type
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onSubmit: (step: SignUpWizardRoutes) => (data: any) => Promise<any>;
  onGoBack: () => void;
  onBasicInformationChange: (
    setError: (name: keyof SignupWizardValues['base-info'], error: {message: string}) => void,
    getValues: () => SignupWizardValues['base-info'],
  ) => void;
  initialStep?: 'experience' | 'years';
};
