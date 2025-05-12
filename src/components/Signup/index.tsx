import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';
import SignUpBlock from '@nodeblocks/frontend-signup-block';
import {CheckPrivacyAgreementProps} from '@nodeblocks/frontend-signup-block/dist/blocks';
import {CheckUserAgreementProps} from '@nodeblocks/frontend-signup-block/dist/blocks';
import {useState} from 'react';

import {links} from '../../constants';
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
  const [data, setData] = useState<SignUpFormData>({
    email: '',
    password: '',
    agreesPrivacyPolicy: false,
    agreesUserAgreement: false,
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

  const handleChange = (name: string) => (value: string | boolean) => {
    setData({...data, [name]: value});
  };

  const handleSignUp = async (data: SignUpFormData) => {
    const {email, password, agreesPrivacyPolicy, agreesUserAgreement} = data;
    const result = await onSignUp(email, password, agreesUserAgreement, agreesPrivacyPolicy);
    setModal({open: result.displayModal, email: result.email});
  };

  const onOpenAgreement = (path: string) => (e: React.MouseEvent<HTMLSpanElement>) => {
    e.preventDefault();
    window.open(path, '_blank');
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
          CheckUserAgreement: {
            label: (
              <Typography color="brand">
                <span onClick={onOpenAgreement(links.termsOfUse)}>利用規約</span>
                <Typography>に同意</Typography>
              </Typography>
            ),
            name: 'agreesUserAgreement',
          },
          CheckPrivacyAgreement: {
            label: (
              <Typography color="brand">
                <span onClick={onOpenAgreement(links.privacyPolicy)}>プライバシーポリシー</span>
                <Typography>に同意</Typography>
              </Typography>
            ),
            name: 'agreesPrivacyPolicy',
          },
          EmailField: {
            label: 'メールアドレス',
            placeholder: 'メールアドレスを入力',
            name: 'email',
            onChange: handleChange('email'),
          },
          PasswordField: {
            label: 'パスワード',
            placeholder: 'パスワードを入力',
            name: 'password',
            errorText: error,
            onChange: handleChange('password'),
          },

          RegisterButton: {
            children: '登録',
            disable: !Object.values(data).every(value => value),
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
                <CheckUserAgreement
                  {...props}
                  checked={data.agreesUserAgreement}
                  onChange={handleChange('agreesUserAgreement')}
                />
              ),
              CheckPrivacyAgreement: (props: CheckPrivacyAgreementProps) => (
                <CheckPrivacyAgreement
                  {...props}
                  checked={data.agreesPrivacyPolicy}
                  onChange={handleChange('agreesPrivacyPolicy')}
                />
              ),
            },
            fieldOrder: fieldOrder,
          };
        }}
      </SignUpBlock>
      <Button className="go-home-button" fill="fill0" width="full" onClick={handleRedirect(routes.home)}>
        前の画面に戻る
      </Button>
    </div>
  );
};
