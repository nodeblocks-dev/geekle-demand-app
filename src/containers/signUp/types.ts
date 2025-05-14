import {Dispatch, SetStateAction} from 'react';

export type SignUpFormData = {
  email: string;
  password: string;
  agreesUserAgreement: boolean;
  agreesPrivacyPolicy: boolean;
};

export type SignUpPageProps = {
  onRedirect: (path: string) => void;
  onSignUp: (
    email: string,
    password: string,
    privacyPolicy: boolean,
    termsOfUse: boolean,
  ) => Promise<{displayModal: boolean; email: string}>;
  error?: string;
};

export type SignUpData = {
  errors: {
    email: string;
    password: string;
  };
  onSignUp: (
    email: string,
    password: string,
    termsOfUse: boolean,
    privacyPolicy: boolean,
  ) => Promise<{displayModal: boolean; email: string}>;
  onRedirect: (url: string) => void;
  data: SignUpFormData;
  setData: Dispatch<SetStateAction<SignUpFormData>>;
  modal: {
    open: boolean;
    email: string;
  };
  setModal: Dispatch<SetStateAction<{open: boolean; email: string}>>;
  onInputChange: (name: keyof SignUpData['errors']) => (value: string | boolean) => void;
};
