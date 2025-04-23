import './styles.css';

import {Button, InputText, Typography} from '@basaldev/blocks-frontend-framework';
import {useState} from 'react';

import {routes} from '../../routes';

export type SettingsChangePasswordPageProps = {
  onSubmit: (oldPassword: string, newPassword: string, repeatPassword: string) => void;
};

type PasswordForm = {
  oldPassword: string;
  newPassword: string;
  repeatPassword: string;
};

export const SettingsChangePasswordPage = ({onSubmit}: SettingsChangePasswordPageProps) => {
  const [value, setValue] = useState<PasswordForm>({
    oldPassword: '',
    newPassword: '',
    repeatPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

  const handleShowOldPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleShowNewPassword = () => {
    setShowNewPassword(!showNewPassword);
  };

  const handleShowRepeatPassword = () => {
    setShowRepeatPassword(!showRepeatPassword);
  };

  const onChange = (name: string) => (value: string) => {
    setValue(prev => ({...prev, [name]: value}));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(value.oldPassword, value.newPassword, value.repeatPassword);
  };

  const isDisabled = !value.oldPassword || !value.newPassword || !value.repeatPassword;

  return (
    <form className="settings-change-password-page" onSubmit={handleSubmit}>
      <div className="settings-change-password-page-old-password">
        <InputText
          label="現在のパスワード"
          onChange={onChange('oldPassword')}
          showPassword={showPassword}
          onShowPasswordClick={handleShowOldPassword}
          placeholder="現在のパスワードを入力"
          inputType="password"
        />
        <a href={routes.resetPasswordRequest} className="cursor-pointer">
          <Typography color="link">パスワードを忘れた方</Typography>
        </a>
      </div>

      <InputText
        label="新しいパスワード"
        onChange={onChange('newPassword')}
        showPassword={showNewPassword}
        onShowPasswordClick={handleShowNewPassword}
        placeholder="新しいパスワードを入力"
        inputType="password"
      />
      <InputText
        label="新しいパスワードを再入力"
        onChange={onChange('repeatPassword')}
        showPassword={showRepeatPassword}
        onShowPasswordClick={handleShowRepeatPassword}
        placeholder="新しいパスワードを再入力"
        inputType="password"
      />
      <Button type="submit" fill="fill" width="full" isDisabled={isDisabled}>
        パスワードを変更
      </Button>
    </form>
  );
};
