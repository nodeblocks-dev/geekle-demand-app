import './styles.css';

import {Typography} from '@basaldev/blocks-frontend-framework';
import {SignInBlock} from '@nodeblocks/frontend-signin-block';
import {PasswordFieldProps} from '@nodeblocks/frontend-signin-block/dist/blocks';
import {TextFormField} from '@nodeblocks/frontend-signup-block';
import React from 'react';

import {routes} from '../../routes';
import {LoadingIcon} from '../../ui-kit/LoadingIcon';

export type LoginPageProps = {
  isLoading: boolean;
  intendedUrl?: string;
  error?: string;
  onLogin: (email: string, password: string) => Promise<void>;
  onRedirect: (redirect: string) => void;
  data: LoginFormData;
  errors: LoginFormData;
  isSubmitDisabled: boolean;
  onInputChange: (value: string, name?: string) => void;
  showPassword: boolean;
  onShowPasswordClick: () => void;
};

type LoginFormData = {
  email: string;
  password: string;
};

export function SigninPage({
  onLogin,
  isLoading,
  onRedirect,
  data,
  errors,
  isSubmitDisabled,
  onInputChange,
  showPassword,
  onShowPasswordClick,
}: LoginPageProps) {
  const handleLoginSubmit = async (data: LoginFormData) => {
    const {email, password} = data;
    await onLogin(email, password);
  };

  const resetPasswordRedirect = () => {
    onRedirect(routes.resetPasswordRequest);
  };

  return (
    <SignInBlock
      onSignIn={handleLoginSubmit}
      className="sign-in-block"
      showResetPassword={true}
      showSignUp={false}
      showTitle={true}
      fieldOptions={{
        SignInTitle: {
          content: 'ログイン',
        },
        EmailField: {
          label: 'メールアドレス',
          placeholder: 'メールアドレスを入力',
          onChange: onInputChange,
          // @ts-expect-error todo: fix backend types
          value: data.email,
          errorText: errors.email,
        },
        PasswordField: {
          label: 'パスワード',
          placeholder: 'パスワードを入力',
          errorText: errors.password,
          onChange: onInputChange,
          // @ts-expect-error todo: fix backend types
          value: data.password,
          resetPasswordRedirect,
          showPassword,
          onShowPasswordClick,
        },
        ResetPassword: {
          content: (
            <a href={routes.signUp}>
              <Typography type="paragraph" size="S">
                まだアカウントをお持ちでない方はこちら
              </Typography>
              <Typography type="paragraph" color="link" size="S">
                会員登録（無料）
              </Typography>
            </a>
          ),
        },
        LoginButton: {
          disable: isLoading || isSubmitDisabled,
          children: <React.Fragment>{isLoading && <LoadingIcon />} ログイン</React.Fragment>,
        },
      }}
    >
      {({defaultBlocks, fieldOrder}) => {
        return {
          blocks: {
            ...defaultBlocks,
            PasswordField: CustomPasswordField,
          },
          fieldOrder: fieldOrder,
        };
      }}
    </SignInBlock>
  );
}

type CustomPasswordFieldProps = PasswordFieldProps & {
  resetPasswordRedirect: () => void;
  showPassword: boolean;
  onShowPasswordClick: () => void;
};
const CustomPasswordField: React.FC<CustomPasswordFieldProps> = ({
  resetPasswordRedirect,
  showPassword,
  onShowPasswordClick,
  ...props
}) => {
  return (
    <div>
      <TextFormField
        {...props}
        name="password"
        inputType="password"
        showPassword={showPassword}
        onShowPasswordClick={onShowPasswordClick}
      />
      <div onClick={resetPasswordRedirect} className="cursor-pointer">
        <Typography type="paragraph" color="link" size="S">
          パスワードを忘れた方
        </Typography>
      </div>
    </div>
  );
};
