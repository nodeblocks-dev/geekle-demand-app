import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';

export type SettingsDeactivatePageProps = {
  onSubmit: () => void;
};

export const SettingsDeactivatePage = ({onSubmit}: SettingsDeactivatePageProps) => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form className="settings-deactivate-page" onSubmit={handleSubmit}>
      <div className="settings-deactivate-page-item">
        <Typography size="M" weight="bold">
          <span className="material-symbols-outlined">warning</span> 退会前にご確認ください
        </Typography>
        <Typography size="M">
          退会すると、ご登録いただいたプロフィール情報、応募情報、企業とのメッセージのやりとりなど、Geekleに保存されている全てのデータが削除されます。
        </Typography>
        <Typography size="M">一度削除されたデータは復旧できませんので、ご注意ください。</Typography>
      </div>
      <Button type="submit" fill="fill" width="full">
        退会する
      </Button>
    </form>
  );
};
