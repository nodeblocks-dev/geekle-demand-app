import NoIcon from '../assets/no_icon.png';
import NoImage from '../assets/no_image.svg';
import NoImageNoBackground from '../assets/no_image-no-background.png';
import {AuditStatus} from '../types/organization';

export const skills_name = 'skills';
export const fallbackImage = NoImage;
export const fallbackIcon = NoIcon;
export const fallbackImageNoBackground = NoImageNoBackground;

export const links = {
  privacyPolicy: '/home',
  //todo: check if its correct
  termsOfUse: 'https://geekle-supply-app-u4q6fb7vaq-an.a.run.app',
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
  ERROR_ACCEPTING_INVITATION: 'アカウント作成に失敗しました',
  INVITATION_NOT_FOUND: '招待が見つかりません',
  FAILED_LOGIN: 'ログインに失敗しました',
  ERROR_PASSWORD_CHANGE: 'パスワードの変更に失敗しました',
  SIGN_UP_FAILED: '登録に失敗しました。別のメールアドレスをお試しいただくか、後ほど再度お試しください。',
  LINK_IS_INVALID: 'リンクが無効です',
  LOGIN_ERROR: 'ログイン情報が正しくありません',
  NO_SINGLE_EMAIL_ADDRESS: 'メールアドレスが存在しません',
  ALREADY_EXISTS: 'メールアドレスの変更に失敗しました',
  LINK_EXPIRED: 'リンクが期限切れです。',
};

export const successMessages = {
  SIGNUP_WIZARD_SUCCESS: 'プロフィールの作成が完了しました',
  VERIFY_EMAIL_SUCCESS: 'メールアドレスの変更が完了しました',
  ACCOUNT_CREATED: 'アカウントの作成が完了しました',
  EMAIL_CHANGED_REQUESTED: '確認メールを送信しました。',
  PASSWORD_CHANGED: 'パスワードを変更しました。',
  PASSWORD_RESET_REQUESTED: '再設定用のURLを記載したメールを送信しました',
  LOGOUT_SUCCESS: 'ログアウトしました',
  BASE_INFO_UPDATED: '基本情報を変更しました',
  SKILLS_INFO_UPDATED: '職種・スキルを変更しました',
  SALARY_INFO_UPDATED: '希望報酬を変更しました',
};

export const validationErrors = {
  ALL_FIELDS_REQUIRED: 'すべての欄にご記入ください',
  TERMS_AND_PRIVACY_POLICY_REQUIRED: '利用規約とプライバシーポリシーに同意してください',
  PASSWORD_TOO_SHORT: (limit: number) => `パスワードは${limit}文字以上で入力してください`,
  PASSWORD_TOO_LONG: (limit: number) => `パスワードは${limit}文字以下で入力してください`,
  PASSWORD_INVALID: 'パスワードは小文字、大文字、数字、記特殊文字(!@#$%^&*()_+\\-=)を含めてください',
  PASSWORD_NOT_MATCH: 'パスワードが一致しません',
  STRING_TOO_SHORT: (limit: number) => `文字数は${limit}文字以上で入力してください`,
  STRING_TOO_LONG: (limit: number) => `文字数は${limit}文字以下で入力してください`,
  TEXT_TOO_LONG: (limit: number) => `文字数は${limit}文字以内で入力してください`,
  PASSWORD_REQUIRED: 'パスワードを入力してください',
  INVALID_STRING: '文字列を入力してください',
  NAME_TOO_LONG: (limit: number) => `名前は${limit}文字以内で入力してください`,
  NAME_INVALID: '名前に無効な文字が含まれています',
  NAME_REQUIRED: '名前を入力してください',
  FURIGANA_REQUIRED: 'フリガナを入力してください',
  FURIGANA_TOO_LONG: (limit: number) => `フリガナは${limit}文字以内で入力してください`,
  FURIGANA_INVALID: 'フリガナはカタカナで入力してください',
  NUMBER_REQUIRED: '数値を入力してください',
  EMAIL_REQUIRED: 'メールアドレスを入力してください',
  EMAIL_INVALID: '有効なメールアドレスを入力してください',
  PHONE_NUMBER_REQUIRED: '電話番号を入力してください',
  PHONE_NUMBER_INVALID: '有効な電話番号を入力してください',
  URL_REQUIRED: 'URLを入力してください',
  URL_INVALID: '有効なURLを入力してください',
  POSTAL_CODE_REQUIRED: '郵便番号を入力してください',
  POSTAL_CODE_INVALID: '有効な郵便番号を入力してください（例：123-4567）',
  ADDRESS_REQUIRED: '住所を入力してください',
  ADDRESS_TOO_LONG: (limit: number) => `住所は${limit}文字以内で入力してください`,
  ADDRESS_INVALID: '住所に無効な文字が含まれています',
  COMPANY_NAME_REQUIRED: '会社名を入力してください',
  COMPANY_NAME_INVALID: '正しい会社名を入力してください',
  SELECTED_OPTION_REQUIRED: 'オプションを選択してください',
  REQUIRED_FIELD: '必須項目です',
  DESCRIPTION_REQUIRED: '説明を入力してください',
  SUMMARY_REQUIRED: '概要を入力してください',
  DATE_REQUIRED: '日付を入力してください',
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
  categories: 100,
  organizationProducts: 20,
  myPageProductsList: 10,
  homeProductsList: 5,
};

export const years_experience = [
  {label: '1年未満', value: 'lt1'},
  {label: '1~3年', value: '1-3'},
  {label: '3~5年', value: '3-5'},
  {label: '5~10年', value: '5-10'},
  {label: '10年以上', value: 'gt10'},
];

export const compensationTypeValues = [
  {label: '時給', value: 'hour'},
  {label: '日給', value: 'day'},
  {label: '月給', value: 'month'},
];

export const compensationAmountValues = {
  day: [
    {label: '日 10000円未満', value: 'lt10000'},
    {label: '日 10000~20000円', value: '10000-20000'},
    {label: '日 20000~30000円', value: '20000-30000'},
    {label: '日 30000~40000円', value: '30000-40000'},
    {label: '日 40000~50000円', value: '40000-50000'},
    {label: '日 50000円以上', value: 'gt50000'},
  ],
  month: [
    {label: '月 20万円未満', value: 'lt200000'},
    {label: '月 20~40万円', value: '200000-400000'},
    {label: '月 40~60万円', value: '400000-600000'},
    {label: '月 60~80万円', value: '600000-800000'},
    {label: '月 80~100万円', value: '800000-1000000'},
    {label: '月 100万円以上', value: 'gt1000000'},
  ],
  hour: [
    {label: '時 2000円未満', value: 'lt2000'},
    {label: '時 2000~3000円', value: '2000-3000'},
    {label: '時 3000~4000円', value: '3000-4000'},
    {label: '時 4000~5000円', value: '4000-5000'},
    {label: '時 5000~6000円', value: '5000-6000'},
    {label: '時 6000円以上', value: 'gt6000'},
  ],
};

export const prefectures = [
  {label: '北海道', value: '北海道'}, // Hokkaido
  {label: '青森県', value: '青森県'}, // Aomori
  {label: '岩手県', value: '岩手県'}, // Iwate
  {label: '宮城県', value: '宮城県'}, // Miyagi
  {label: '秋田県', value: '秋田県'}, // Akita
  {label: '山形県', value: '山形県'}, // Yamagata
  {label: '福島県', value: '福島県'}, // Fukushima
  {label: '茨城県', value: '茨城県'}, // Ibaraki
  {label: '栃木県', value: '栃木県'}, // Tochigi
  {label: '群馬県', value: '群馬県'}, // Gunma
  {label: '埼玉県', value: '埼玉県'}, // Saitama
  {label: '千葉県', value: '千葉県'}, // Chiba
  {label: '東京都', value: '東京都'}, // Tokyo
  {label: '神奈川県', value: '神奈川県'}, // Kanagawa
  {label: '新潟県', value: '新潟県'}, // Niigata
  {label: '富山県', value: '富山県'}, // Toyama
  {label: '石川県', value: '石川県'}, // Ishikawa
  {label: '福井県', value: '福井県'}, // Fukui
  {label: '山梨県', value: '山梨県'}, // Yamanashi
  {label: '長野県', value: '長野県'}, // Nagano
  {label: '岐阜県', value: '岐阜県'}, // Gifu
  {label: '静岡県', value: '静岡県'}, // Shizuoka
  {label: '愛知県', value: '愛知県'}, // Aichi
  {label: '三重県', value: '三重県'}, // Mie
  {label: '滋賀県', value: '滋賀県'}, // Shiga
  {label: '京都府', value: '京都府'}, // Kyoto
  {label: '大阪府', value: '大阪府'}, // Osaka
  {label: '兵庫県', value: '兵庫県'}, // Hyogo
  {label: '奈良県', value: '奈良県'}, // Nara
  {label: '和歌山県', value: '和歌山県'}, // Wakayama
  {label: '鳥取県', value: '鳥取県'}, // Tottori
  {label: '島根県', value: '島根県'}, // Shimane
  {label: '岡山県', value: '岡山県'}, // Okayama
  {label: '広島県', value: '広島県'}, // Hiroshima
  {label: '山口県', value: '山口県'}, // Yamaguchi
  {label: '徳島県', value: '徳島県'}, // Tokushima
  {label: '香川県', value: '香川県'}, // Kagawa
  {label: '愛媛県', value: '愛媛県'}, // Ehime
  {label: '高知県', value: '高知県'}, // Kochi
  {label: '福岡県', value: '福岡県'}, // Fukuoka
  {label: '佐賀県', value: '佐賀県'}, // Saga
  {label: '長崎県', value: '長崎県'}, // Nagasaki
  {label: '熊本県', value: '熊本県'}, // Kumamoto
  {label: '大分県', value: '大分県'}, // Oita
  {label: '宮崎県', value: '宮崎県'}, // Miyazaki
  {label: '鹿児島県', value: '鹿児島県'}, // Kagoshima
  {label: '沖縄県', value: '沖縄県'}, // Okinawa
];
