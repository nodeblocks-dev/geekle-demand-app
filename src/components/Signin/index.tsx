import './styles.css';

import {Typography} from '@basaldev/blocks-frontend-framework';
import {SignInBlock} from '@nodeblocks/frontend-signin-block';
import React from 'react';

import {routes} from '../../routes';

export type LoginPageProps = {
  isLoading: boolean;
  intendedUrl?: string;
  error?: string;
  onLogin: (email: string, password: string) => Promise<void>;
  onRedirect: (redirect: string) => void;
};

type LoginFormData = {
  email: string;
  password: string;
};

export function SigninPage({onLogin, isLoading, error, onRedirect}: LoginPageProps) {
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
          disable: isLoading,
          children: <React.Fragment>ログイン</React.Fragment>,
        },
      }}
    >
      {({defaultBlocks, fieldOrder}) => {
        return {
          blocks: {
            ...defaultBlocks,
            PasswordField: () => {
              return (
                <div>
                  <defaultBlocks.PasswordField label="パスワード" placeholder="パスワードを入力" />
                  <div onClick={resetPasswordRedirect} className="cursor-pointer">
                    <Typography type="paragraph" color="link" size="S">
                      パスワードを忘れた方
                    </Typography>
                  </div>
                  {error && (
                    <Typography type="paragraph" color="error" size="S">
                      {error}
                    </Typography>
                  )}
                </div>
              );
            },
          },
          fieldOrder: fieldOrder,
        };
      }}
    </SignInBlock>
  );
}
