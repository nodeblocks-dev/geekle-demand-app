import './styles.css';

import {Button, InputText, Typography} from '@basaldev/blocks-frontend-framework';
import {FormEvent} from 'react';

export type SettingsChangeEmailPageProps = {
  email: string;
  onSubmit: (email: string) => Promise<void>;
};

export const SettingsChangeEmailPage = ({email, onSubmit}: SettingsChangeEmailPageProps) => {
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
        <InputText name="email" placeholder="新しいメールアドレスを入力してください" />
      </div>
      <Button fill="fill" width="full" type="submit">
        メールアドレスを変更
      </Button>
    </form>
  );
};
