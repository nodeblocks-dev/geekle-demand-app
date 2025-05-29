import {Typography} from '@basaldev/blocks-frontend-framework';
import {Modal} from '@basaldev/blocks-frontend-framework';
import {useState} from 'react';

type ConfirmEmailModalProps = {
  open: boolean;
  email: string;
  onLogout: () => void;
  onResendEmail: () => void;
};

export const ConfirmEmailModal = ({open, email, onLogout, onResendEmail}: ConfirmEmailModalProps) => {
  const [isSent, setIsSent] = useState(false);

  const handleResendEmail = () => {
    onResendEmail();
    setIsSent(true);
  };

  return (
    <Modal
      displayModal={open}
      title={`メールアドレスを\n認証してください`}
      contentFill="fill0"
      titleIcon="mail"
      headerAlign="center"
      contentAlign="center"
      paddingSize="XL"
      size="M"
      contentPadding={false}
      actionItems={[
        {
          actionItemType: 'modalButtonPair',
          layout: 'horizontal',
          button2: {
            label: '認証メールを再送',
            onClick: handleResendEmail,
            variant: 'outline',
            colorType: 'secondary',
            isDisabled: isSent,
            size: 'M',
            textWeight: 'normal',
          },
          button1: {
            label: 'ログアウト',
            onClick: onLogout,
            variant: 'outline',
            colorType: 'secondary',
            size: 'M',
            textWeight: 'normal',
          },
        },
      ]}
      content={
        <div>
          <Typography color="mid-emphasis" size="S">
            {email}宛に認証メールを送信しました。
          </Typography>
          <br />
          <br />
          <br />
          <Typography color="mid-emphasis" size="S">
            メールアドレスの認証が完了すると、 プロフィールの作成、求人への応募、 興味ありへの追加など基本的な
            操作が可能になります。
          </Typography>
        </div>
      }
    />
  );
};
