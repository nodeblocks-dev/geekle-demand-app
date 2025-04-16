import {Typography} from '@basaldev/blocks-frontend-framework';
import {Modal} from '@basaldev/blocks-frontend-framework';

type ConfirmEmailModalProps = {
  open: boolean;
  email: string;
};

export const ConfirmEmailModal = ({open, email}: ConfirmEmailModalProps) => {
  return (
    <Modal
      displayModal={open}
      title={`メールアドレスを\n認証してください`}
      contentFill="fill0"
      titleIcon={'mail'}
      headerAlign="center"
      contentAlign="center"
      paddingSize="S"
      contentPadding={false}
      content={
        <div>
          <Typography>{email}宛に認証メールを送信しました。</Typography>
          <br />
          <br />
          <Typography>
            メールアドレスの認証が完了すると、 プロフィールの作成、求人への応募、 興味ありへの追加など基本的な
            操作が可能になります。
          </Typography>
        </div>
      }
    />
  );
};
