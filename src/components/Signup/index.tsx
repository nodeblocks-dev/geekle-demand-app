import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';
import SignUpBlock from '@nodeblocks/frontend-signup-block';
import {CheckPrivacyAgreementProps} from '@nodeblocks/frontend-signup-block/dist/blocks';
import {CheckUserAgreementProps} from '@nodeblocks/frontend-signup-block/dist/blocks';
import {useState} from 'react';

import {routes} from '../../routes';
import {ConfirmEmailModal} from '../../ui-kit/ConfirmEmailModal';
import {CheckPrivacyAgreement, CheckUserAgreement} from './blocks';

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

export const SignUpPage = ({onRedirect, onSignUp, error}: SignUpPageProps) => {
  const [agreement, setAgreement] = useState<{
    privacyPolicy: boolean;
    termsOfUse: boolean;
  }>({
    privacyPolicy: false,
    termsOfUse: false,
  });
  const [modal, setModal] = useState<{
    open: boolean;
    email: string;
  }>({
    open: false,
    email: '',
  });

  const handleRedirect = (path: string) => () => {
    onRedirect(path);
  };

  const handleSignUp = async (data: SignUpFormData) => {
    const {email, password, agreesPrivacyPolicy, agreesUserAgreement} = data;
    const result = await onSignUp(email, password, agreesUserAgreement, agreesPrivacyPolicy);
    setModal({open: result.displayModal, email: result.email});
  };

  const onUserAgreementChange = (checked: boolean) => {
    setAgreement({...agreement, termsOfUse: checked});
  };

  const onPrivacyPolicyChange = (checked: boolean) => {
    setAgreement({...agreement, privacyPolicy: checked});
  };

  return (
    <div className="nbb-signup-container">
      <ConfirmEmailModal open={modal.open} email={modal.email} />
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
            name: 'agreesUserAgreement',
          },
          CheckPrivacyAgreement: {
            label: (
              <Typography color="brand">
                プライバシーポリシー<Typography>に同意</Typography>
              </Typography>
            ),
            name: 'agreesPrivacyPolicy',
          },
          RegisterButton: {
            children: '登録',
            disable: !agreement.termsOfUse || !agreement.privacyPolicy,
          },
          GotoSignIn: {
            content: (
              <div onClick={handleRedirect(routes.signIn)}>
                <Typography color="mid-emphasis">
                  すでに会員の方はこちらから<Typography color="brand">ログイン</Typography>
                </Typography>
              </div>
            ),
          },
        }}
      >
        {({defaultBlocks, fieldOrder}) => {
          return {
            blocks: {
              ...defaultBlocks,
              CheckUserAgreement: (props: CheckUserAgreementProps) => (
                <CheckUserAgreement {...props} checked={agreement.termsOfUse} onChange={onUserAgreementChange} />
              ),
              CheckPrivacyAgreement: (props: CheckPrivacyAgreementProps) => (
                <CheckPrivacyAgreement {...props} checked={agreement.privacyPolicy} onChange={onPrivacyPolicyChange} />
              ),
            },
            fieldOrder,
          };
        }}
      </SignUpBlock>
      <Button className="go-home-button" fill="fill0" width="full" onClick={handleRedirect(routes.home)}>
        前の画面に戻る
      </Button>
    </div>
  );
};
