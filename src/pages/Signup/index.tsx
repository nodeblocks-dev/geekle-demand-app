import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';
import SignUpBlock from '@nodeblocks/frontend-sign-up-block';

import {routes} from '../../routes';

export type SignUpFormData = {
  email: string;
  password: string;
  agreesUserAgreement: boolean;
  agreesPrivacyPolicy: boolean;
};

export type SignUpPageProps = {
  onRedirect: (path: string) => void;
  onSignUp: (email: string, password: string, privacyPolicy: boolean, termsOfUse: boolean) => Promise<boolean>;
  error?: string;
};

export const SignUpPage = ({onRedirect, onSignUp, error}: SignUpPageProps) => {
  const handleRedirect = (path: string) => () => {
    onRedirect(path);
  };

  const handleSignUp = async (data: SignUpFormData) => {
    const {email, password, agreesPrivacyPolicy, agreesUserAgreement} = data;
    await onSignUp(email, password, agreesUserAgreement, agreesPrivacyPolicy);
  };

  return (
    <div className="nbb-signup-container">
      <SignUpBlock<SignUpFormData>
        onSignUp={handleSignUp}
        fieldOrder={['EmailField', 'PasswordField', 'CheckUserAgreement', 'CheckPrivacyAgreement']}
        fieldOptions={{
          SignUpTitle: {
            content: 'メールアドレスで登録',
          },
          EmailField: {
            label: 'メールアドレス',
            placeholder: 'メールアドレスを入力',
          },
          PasswordField: {
            label: 'パスワードを入力',
            placeholder: 'パスワードを入力',
            errorText: error,
          },
          CheckUserAgreement: {
            label: (
              <Typography color="brand">
                利用規約<Typography>に同意</Typography>
              </Typography>
            ),
          },
          CheckPrivacyAgreement: {
            label: (
              <Typography color="brand">
                プライバシーポリシー<Typography>に同意</Typography>
              </Typography>
            ),
          },
          RegisterButton: {
            children: '送信',
          },
          GotoSignIn: {
            content: (
              <div onClick={handleRedirect(routes.signIn)}>
                <Typography color="brand">
                  すでに会員の方はこちらから<Typography>に同意</Typography>
                </Typography>
              </div>
            ),
          },
        }}
      />
      <Button className="go-home-button" fill="fill0" width="full" onClick={handleRedirect(routes.home)}>
        前の画面に戻る
      </Button>
    </div>
  );
};
