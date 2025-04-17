import {routes} from '../routes';
import {AppState} from '../types/common';
import {extractParams, isPathMatchingPattern} from '../utils/url';

type ExtractorHandler<T = Record<string, string>> = {
  pattern: string;
  format: (params: T, state: AppState) => {label: string; url: string}[];
};

const extractors: ExtractorHandler[] = [
  {
    pattern: '/positions',
    format: () => [
      {label: 'トップ', url: routes.home},
      {label: '求人詳細', url: routes.positions},
    ],
  },
  {
    pattern: '/positions/:id',
    format: ({id}: Record<string, string>, state: AppState) => [
      {label: 'トップ', url: routes.home},
      {label: '求人詳細', url: routes.positions},
      {
        label: state.product?.organization?.name || '',
        url: routes.organizationById(state.product?.organization?.id || ''),
      },
      {label: state.product?.name || '求人詳細', url: routes.positionId(id)},
    ],
  },
  {
    pattern: '/organization/:id/positions',
    format: ({id}: Record<string, string>, state: AppState) => [
      {label: 'トップ', url: routes.home},
      {label: '求人詳細', url: routes.positions},
      {label: state.organization?.name || '', url: routes.organizationById(id)},
      {label: '求人一覧', url: routes.organizationPositionsList(id)},
    ],
  },
  {
    pattern: '/job-applications',
    format: () => [
      {label: 'トップ', url: routes.home},
      {label: '応募 | 応募済み', url: routes.applications},
    ],
  },
  {
    pattern: '/settings',
    format: () => [
      {label: 'トップ', url: routes.home},
      {label: '設定', url: routes.settings},
    ],
  },
  {
    pattern: '/profile',
    format: () => [
      {label: 'トップ', url: routes.home},
      {label: 'プロフィール', url: routes.profile},
    ],
  },

  // not in figma
  {
    pattern: '/messages/topics',
    format: () => [
      {label: 'トップ', url: routes.home},
      {label: 'メッセージ', url: routes.chat},
    ],
  },
  {
    pattern: '/positions/filter',
    format: () => [
      {label: 'トップ', url: routes.home},
      {label: '求人詳細', url: routes.positions},
      {label: 'フィルター', url: routes.positionsFilter},
    ],
  },
  {
    pattern: '/organization/:id',
    format: ({id}: Record<string, string>, state: AppState) => [
      {label: 'トップ', url: routes.home},
      {label: '求人詳細', url: routes.positions},
      {label: state.organization?.name || '企業詳細', url: routes.organizationById(id)},
    ],
  },
  {
    pattern: '/messages/topics/:topicId',
    format: ({topicId}: Record<string, string>, state: AppState) => [
      {label: 'トップ', url: routes.home},
      {label: 'メッセージ', url: routes.chat},
      {label: state.topics.find(t => t.id === topicId)?.name || 'トピック', url: routes.topicMessagesMobile(topicId)},
    ],
  },
  {
    pattern: '/settings/change-email',
    format: () => [
      {label: 'トップ', url: routes.home},
      {label: '設定', url: routes.settings},
      {label: 'メールアドレス変更', url: routes.settingsChangeEmail},
    ],
  },
  {
    pattern: '/settings/change-password',
    format: () => [
      {label: 'トップ', url: routes.home},
      {label: '設定', url: routes.settings},
      {label: 'パスワード変更', url: routes.settingsChangePassword},
    ],
  },
  {
    pattern: '/settings/deactivate-account',
    format: () => [
      {label: 'トップ', url: routes.home},
      {label: '設定', url: routes.settings},
      {label: '退会手続き', url: routes.settingsDeactivateAccount},
    ],
  },
  {
    pattern: '/settings/deactivate-account-success',
    format: () => [
      {label: 'トップ', url: routes.home},
      {label: '設定', url: routes.settings},
      {label: '退会完了', url: routes.settingsDeactivateAccountSuccess},
    ],
  },
];

export function getBreadcrumbs(path: string, state: AppState) {
  const extractor = extractors.find(extractor => isPathMatchingPattern(path, extractor.pattern));
  return extractor ? extractor.format(extractParams(path, extractor.pattern), state) : undefined;
}
