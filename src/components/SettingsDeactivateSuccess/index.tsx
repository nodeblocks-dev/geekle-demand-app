import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';

export type SettingsDeactivateSuccessPageProps = {
  onRedirect: () => void;
};

export const SettingsDeactivateSuccessPage = ({onRedirect}: SettingsDeactivateSuccessPageProps) => {
  return (
    <div className="settings-deactivate-success">
      <span className="material-symbols-outlined check-circle">check_circle</span>
      <Typography size="2XL" weight="bold">
        退会手続きが完了しました
      </Typography>
      <Button width="full" fill="fill" onClick={onRedirect}>
        トップに戻る
      </Button>
    </div>
  );
};
