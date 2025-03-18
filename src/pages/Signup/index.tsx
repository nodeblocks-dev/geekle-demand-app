import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';
import SignUpBlock from '@nodeblocks/frontend-sign-up-block';
import {useState} from 'react';

import {routes} from '../../routes';
import {SuccessModal} from './blocks';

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
  const [successEmail, setSuccessEmail] = useState<string | undefined>(undefined);

  const handleRedirect = (path: string) => () => {
    onRedirect(path);
  };

  const handleSignUp = async (data: SignUpFormData) => {
    const {email, password, agreesPrivacyPolicy, agreesUserAgreement} = data;
    console.log(data);
    const success = await onSignUp(email, password, agreesUserAgreement, agreesPrivacyPolicy);
    if (success) {
      setSuccessEmail(email);
    }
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
              <Typography color="brand">
                すでに会員の方はこちらから<Typography>に同意</Typography>
              </Typography>
            ),
          },
        }}
      />
      <Button className="go-home-button" fill="fill0" width="full" onClick={handleRedirect(routes.home)}>
        前の画面に戻る
      </Button>
      <SuccessModal open={!!successEmail} email={successEmail || ''} />
    </div>
  );
};
