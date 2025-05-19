import './styles.css';

import {Button, InputText, Typography} from '@basaldev/blocks-frontend-framework';

import {ChangePasswordForm, ChangePasswordSettingsData} from '../../containers/changePasswordSettings/types';
import {routes} from '../../routes';

export const SettingsChangePasswordPage = ({
  onSubmit,
  value,
  setValue,
  showPassword,
  setShowPassword,
  showNewPassword,
  setShowNewPassword,
  showRepeatPassword,
  setShowRepeatPassword,
  onInputChange,
  errors,
}: ChangePasswordSettingsData) => {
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
    onInputChange(value, name as keyof ChangePasswordForm);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(value.oldPassword, value.newPassword, value.repeatPassword);
  };

  const isDisabled =
    !value.oldPassword || !value.newPassword || !value.repeatPassword || Object.values(errors).some(error => error);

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
          errorText={errors.oldPassword}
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
        errorText={errors.newPassword}
      />
      <InputText
        label="新しいパスワードを再入力"
        onChange={onChange('repeatPassword')}
        showPassword={showRepeatPassword}
        onShowPasswordClick={handleShowRepeatPassword}
        placeholder="新しいパスワードを再入力"
        inputType="password"
        errorText={errors.repeatPassword}
      />
      <Button type="submit" fill="fill" width="full" isDisabled={isDisabled}>
        パスワードを変更
      </Button>
    </form>
  );
};
