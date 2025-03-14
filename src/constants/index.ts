import {AuditStatus} from '../types/organization';

export const links = {
  stripe: 'https://dashboard.stripe.com/login',
};

export const statuses: Record<AuditStatus, string> = {
  [AuditStatus.WAITING_FOR_REVIEW]: '審査中',
  [AuditStatus.APPROVED]: '承認済',
  [AuditStatus.REJECTED]: '却下',
  //no in use
  [AuditStatus.IN_REVIEW]: '審査中',
  [AuditStatus.CHANGE_REQUESTED]: '変更依頼中',
  [AuditStatus.WAITING_FOR_CHANGE_REVIEW]: '変更依頼中',
};

export const errorMessages = {
  COMMON_ERROR: 'エラーが発生しました',
  ERROR_CREATING_INVITATION: 'メールアドレスはすでに存在します',
  PASSWORD_NOT_MATCH: 'パスワードが一致しません',
  ALL_FIELDS_REQUIRED: 'すべての欄にご記入ください',
  ERROR_ACCEPTING_INVITATION: 'アカウント作成に失敗しました',
  INVITATION_NOT_FOUND: '招待が見つかりません',
  FAILED_LOGIN: 'ログインに失敗しました',
  ERROR_PASSWORD_CHANGE: 'パスワードの変更に失敗しました',
  ERROR_PHONE_CHANGE: '電話番号の変更に失敗しました',
  ERROR_EMAIL_CHANGE: 'メールアドレスの変更に失敗しました',
  ERROR_NAME_CHANGE: 'プロフィール名の変更に失敗しました',
};

export const successMessages = {
  ACCOUNT_CREATED: 'アカウント作成が完了しました',
  INVITATION_SENT: '招待メールの送信が完了しました',
  REJECT_APPLICATION: (organizationName: string) => `${organizationName}を却下しました`,
  APPROVE_APPLICATION: (organizationName: string) => `${organizationName}を承認しました`,
  USER_UNLOCKED: (name: string) => `${name}の利用を再開しました。`,
  USER_LOCKED: (name: string) => `${name}の利用を停止しました。`,
  NAME_CHANGED: 'プロフィール名の変更が完了しました。',
  EMAIL_CHANGED: '変更後のメールアドレスに確認メールを送信しました。',
  PHONE_CHANGED: '電話番号の変更が完了しました。',
  PASSWORD_CHANGED: 'パスワードの変更が完了しました。',
  PASSWORD_RESET_REQUESTED: '再設定用のURLを記載したメールを送信しました',
};

export const pageSize = {
  ordersList: 20,
  organizationApplicationList: 20,
  organizationList: 20,
  productFilteredList: 20,
  topicMessagesList: 20,
  topicsList: 20,
  invitations: 20,
  productsList: 20,
  usersList: 20,
};
