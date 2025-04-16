import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';

export type ResetPasswordSuccessPageProps = {
  onRedirect: () => void;
};

export const ResetPasswordSuccessPage = ({onRedirect}: ResetPasswordSuccessPageProps) => {
  return (
    <div className="nbb-reset-password-success">
      <span className="material-symbols-outlined check-circle">check_circle</span>
      <Typography size="2XL" weight="bold">
        パスワードの再設定が 完了しました
      </Typography>
      <Button width="full" fill="fill" onClick={onRedirect}>
        トップに戻る
      </Button>
    </div>
  );
};
