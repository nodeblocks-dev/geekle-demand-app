import {routes} from '../routes';
import {AppState} from '../types/common';
import {extractParams, isPathMatchingPattern} from '../utils/url';

type ExtractorHandler<T = Record<string, string>> = {
  pattern: string;
  format: (params: T, state: AppState) => {label: string; url: string}[];
};

const extractors: ExtractorHandler[] = [
  {
    pattern: '/home',
    format: () => [{label: 'ホーム', url: routes.home}],
  },
  {
    pattern: '/organization/:id/positions',
    format: ({id}: Record<string, string>, state: AppState) => {
      return [
        {label: 'ホーム', url: routes.home},
        {label: '求人検索', url: routes.positions},
        {label: state.organization?.name || '', url: routes.organizationById(id)},
        {label: '求人一覧', url: routes.organizationPositionsList(id)},
      ];
    },
  },
];

export function getBreadcrumbs(path: string, state: AppState) {
  const extractor = extractors.find(extractor => isPathMatchingPattern(path, extractor.pattern));
  return extractor ? extractor.format(extractParams(path, extractor.pattern), state) : [];
}
