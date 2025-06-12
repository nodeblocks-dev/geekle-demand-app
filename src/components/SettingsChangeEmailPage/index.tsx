import './styles.css';

import {Button, InputText, Typography} from '@basaldev/blocks-frontend-framework';
import {FocusEventHandler, FormEvent} from 'react';

export type SettingsChangeEmailPageProps = {
  email: string;
  onSubmit: (email: string) => Promise<void>;
  newEmail: string;
  emailError: string;
  onChange: (value: string, name?: string) => void;
  isSubmitDisabled: boolean;
  onInputBlur: FocusEventHandler<HTMLInputElement>;
};

export const SettingsChangeEmailPage = ({
  email,
  newEmail,
  emailError,
  onChange,
  isSubmitDisabled,
  onSubmit,
  onInputBlur,
}: SettingsChangeEmailPageProps) => {
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const email = formData.get('email') as string;
    await onSubmit(email);
  };
  return (
    <form className="settings-change-email-page" onSubmit={handleSubmit}>
      <div className="settings-change-email-page-item">
        <Typography size="S" weight="bold">
          現在のメールアドレス
        </Typography>
        <Typography size="M">{email}</Typography>
      </div>
      <div className="settings-change-email-page-item">
        <Typography size="S" weight="bold">
          新しいメールアドレス
        </Typography>
        <InputText
          name="email"
          placeholder="新しいメールアドレスを入力"
          onChange={onChange}
          value={newEmail}
          errorText={emailError}
          onBlur={onInputBlur}
        />
      </div>
      <Button fill="fill" width="full" type="submit" isDisabled={isSubmitDisabled}>
        メールアドレスを変更
      </Button>
    </form>
  );
};
