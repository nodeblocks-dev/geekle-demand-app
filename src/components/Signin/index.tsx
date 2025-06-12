import './styles.css';

import {InputTextProps, Typography} from '@basaldev/blocks-frontend-framework';
import {SignIn as SignInBlock} from '@nodeblocks/frontend-signin-block';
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
  onInputBlur: (value: string, name: string) => void;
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
  onInputBlur,
}: LoginPageProps) {
  const handleLoginSubmit = async (data: LoginFormData) => {
    const {email, password} = data;
    await onLogin(email, password);
  };

  const resetPasswordRedirect = () => {
    onRedirect(routes.resetPasswordRequest);
  };

  return (
    <SignInBlock onSubmit={handleLoginSubmit} onChange={() => {}} data={data} className="sign-in-block">
      {/* eslint-disable-next-line */}
      {({defaultBlocks: {gotoSignUp: _, ...defaultBlocks}, defaultBlockOrder}) => {
        return {
          blocks: {
            ...defaultBlocks,
            signInTitle: <SignInBlock.SignInTitle>ログイン</SignInBlock.SignInTitle>,
            emailField: (
              <SignInBlock.EmailField
                label="メールアドレス"
                placeholder="メールアドレスを入力"
                onChange={onInputChange}
                value={data.email}
                errorText={errors.email}
                isRequired={false}
                onBlur={({target}) => onInputBlur(target.value, target.name)}
              />
            ),
            resetPassword: (
              <SignInBlock.ResetPassword>
                <a href={routes.signUp}>
                  <Typography type="paragraph" size="S">
                    まだアカウントをお持ちでない方はこちら
                  </Typography>
                  <Typography type="paragraph" color="link" size="S">
                    会員登録（無料）
                  </Typography>
                </a>
              </SignInBlock.ResetPassword>
            ),
            passwordField: (
              <CustomPasswordField
                label="パスワード"
                placeholder="パスワードを入力"
                onChange={onInputChange}
                value={data.password}
                errorText={errors.password}
                resetPasswordRedirect={resetPasswordRedirect}
                showPassword={showPassword}
                onShowPasswordClick={onShowPasswordClick}
              />
            ),
            signInButton: (
              <SignInBlock.SignInButton isDisabled={isLoading || isSubmitDisabled}>
                <React.Fragment>{isLoading && <LoadingIcon />} ログイン</React.Fragment>
              </SignInBlock.SignInButton>
            ),
          },
          blockOrder: defaultBlockOrder,
        };
      }}
    </SignInBlock>
  );
}

type CustomPasswordFieldProps = InputTextProps & {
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
      <SignInBlock.TextField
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
