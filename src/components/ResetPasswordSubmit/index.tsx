import './styles.css';

import {ResetPassword} from '@nodeblocks/frontend-reset-password-block';

type FormValues = {
  password: string;
  confirmPassword: string;
};

export type ResetPasswordSubmitPageProps = {
  onSubmitResetPassword: (password: string, repeatPassword: string) => void;
  errors: {
    password: string;
    confirmPassword: string;
  };
  isSubmitDisabled: boolean;
  onInputChange: (name: keyof FormValues) => (value: string) => void;
};

export function ResetPasswordSubmitPage({
  onSubmitResetPassword,
  errors,
  isSubmitDisabled,
  onInputChange,
}: ResetPasswordSubmitPageProps) {
  const handleSubmitResetPassword = (data: FormValues) => {
    onSubmitResetPassword(data.password, data.confirmPassword);
  };

  return (
    <ResetPassword<FormValues>
      className="reset-password-wrapper"
      viewType="confirm_password"
      onResetPassword={handleSubmitResetPassword}
      fieldOptions={{
        Title: {
          content: 'パスワードの再設定',
        },
        PasswordField: {
          label: '新しいパスワード',
          placeholder: '新しいパスワードを入力',
          errorText: errors.password,
          onChange: onInputChange('password'),
        },
        ConfirmPasswordField: {
          label: '新しいパスワードを再入力',
          placeholder: '新しいパスワードを再入力',
          errorText: errors.confirmPassword,
          onChange: onInputChange('confirmPassword'),
        },
        ResetPasswordButton: {
          children: '送信',
          disable: isSubmitDisabled,
        },
      }}
      showGoto={false}
    ></ResetPassword>
  );
}
