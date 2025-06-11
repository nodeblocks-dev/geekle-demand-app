import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';
import SignUpBlock from '@nodeblocks/frontend-signup-block';

import {links} from '../../constants';
import {SignUpData, SignUpFormData} from '../../containers/signUp/types';
import {routes} from '../../routes';
import {CheckPrivacyAgreement, CheckUserAgreement} from './blocks';

export const SignUpPage = ({onRedirect, onSignUp, errors, data, setData, onInputChange, onInputBlur}: SignUpData) => {
  const handleRedirect = (path: string) => () => {
    onRedirect(path);
  };

  const handleChange = (name: string) => (value: string | boolean) => {
    setData({...data, [name]: value});
  };

  const handleSignUp = async (data: SignUpFormData) => {
    const {email, password, agreesPrivacyPolicy, agreesUserAgreement} = data;
    await onSignUp(email, password, agreesUserAgreement, agreesPrivacyPolicy);
  };

  const onOpenAgreement = (path: string) => (e: React.MouseEvent<HTMLSpanElement>) => {
    e.preventDefault();
    window.open(path, '_blank');
  };

  return (
    <div className="nbb-signup-container">
      <SignUpBlock<SignUpFormData> onSubmit={handleSignUp} onChange={() => {}} data={data}>
        {({defaultBlocks, defaultBlockOrder}) => {
          return {
            blocks: {
              ...defaultBlocks,
              signUpTitle: <SignUpBlock.SignUpTitle>メールアドレスで登録</SignUpBlock.SignUpTitle>,
              emailField: (
                <SignUpBlock.EmailField
                  label="メールアドレス"
                  placeholder="メールアドレスを入力"
                  name="email"
                  onChange={onInputChange('email')}
                  errorText={errors.email}
                  onBlur={({target}) => onInputBlur(target.value, target.name)}
                  value={data.email}
                  isRequired={false}
                />
              ),
              passwordField: (
                <SignUpBlock.PasswordField
                  label="パスワード"
                  placeholder="パスワードを入力"
                  name="password"
                  onChange={onInputChange('password')}
                  errorText={errors.password}
                  value={data.password}
                  isRequired={false}
                />
              ),
              signUpButton: (
                <SignUpBlock.SignUpButton
                  isDisabled={!Object.values(data).every(value => value) || Object.values(errors).some(error => error)}
                >
                  登録
                </SignUpBlock.SignUpButton>
              ),
              gotoSignIn: (
                <SignUpBlock.GotoSignIn>
                  <div onClick={handleRedirect(routes.signIn)}>
                    <Typography color="mid-emphasis">
                      すでに会員の方はこちらから<Typography color="brand">ログイン</Typography>
                    </Typography>
                  </div>
                </SignUpBlock.GotoSignIn>
              ),
              termsOfUse: (
                <CheckUserAgreement
                  checked={data.agreesUserAgreement}
                  onChange={handleChange('agreesUserAgreement')}
                  label={
                    <Typography color="brand">
                      <span onClick={onOpenAgreement(links.termsOfUse)}>利用規約</span>
                      <Typography>に同意</Typography>
                    </Typography>
                  }
                  name="agreesUserAgreement"
                />
              ),
              privacyPolicy: (
                <CheckPrivacyAgreement
                  checked={data.agreesPrivacyPolicy}
                  onChange={handleChange('agreesPrivacyPolicy')}
                  label={
                    <Typography color="brand">
                      <span onClick={onOpenAgreement(links.privacyPolicy)}>プライバシーポリシー</span>
                      <Typography>に同意</Typography>
                    </Typography>
                  }
                  name="agreesPrivacyPolicy"
                />
              ),
            },
            blockOrder: defaultBlockOrder,
          };
        }}
      </SignUpBlock>
      <Button className="go-home-button" fill="fill0" width="full" onClick={handleRedirect(routes.home)}>
        前の画面に戻る
      </Button>
    </div>
  );
};
