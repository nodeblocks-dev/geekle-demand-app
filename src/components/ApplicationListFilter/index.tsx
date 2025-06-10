import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';
import {type api} from '@basaldev/blocks-frontend-sdk';
import {FilterList} from '@nodeblocks/frontend-filter-list-block';
import {type CatalogFilter} from '@nodeblocks/matching-app-domain/dist/types';
import {useMemo} from 'react';

import {prefectures, skills_name} from '../../constants';
import {routes} from '../../routes';
import {translations} from '../../translations';
import {Checkbox} from './blocks';

const filterFields = {
  location: 'addressLine1',
  remote: 'customFields.supports_remote_work',
  profession: 'category.name',
  skills: 'attributes.value',
};

const filterCommands: Record<keyof typeof filterFields, 'eq' | 'co' | 'regex'> = {
  location: 'eq',
  remote: 'eq',
  profession: 'eq',
  skills: 'co',
};

const limits = {
  location: 5,
  profession: 3,
  skills: 10,
};

const getLimits = (groupName: string, selected: FilterChild[]) => {
  const name = groupName === 'remote' ? 'location' : groupName;
  const groupNames = groupName === 'remote' || groupName === 'location' ? ['location', 'remote'] : [groupName];
  return (
    selected?.filter(filter => groupNames.includes(filter.groupName || ''))?.length >=
    limits[name as keyof typeof limits]
  );
};

const filterOptions = [
  {
    title: '勤務地',
    subtitle: '勤務地は最大5件設定出来ます',
    value: 'location',
    columns: 2 as 1 | 2,
    children: [
      {
        label: 'リモートワーク',
        value: true,
        groupName: 'remote',
        columns: 1 as 1 | 2,
      },
      ...(prefectures?.map(prefecture => ({
        label: prefecture.label,
        value: prefecture.value,
        groupName: 'location',
        columns: 2 as 1 | 2,
      })) || []),
    ],
  },
];

type FilterChild = {
  label: string;
  value: string;
  groupName?: string;
  checked?: boolean;
};

type SkillsByGroup = Record<
  string,
  Array<{
    groupName?: string;
    key: string;
    value: string;
  }>
>;
export type ApplicationListFilterProps = {
  selectedFilters: CatalogFilter[];
  categories: api.CategoryResponse[];
  attributes: api.AttributeResponse[];
  onSelectFilter: (filter: CatalogFilter) => void;
  onRemoveFilter: (filter: CatalogFilter) => void;
  onResetFilter: () => void;
  onFilter: () => void;
};

export const ApplicationListFilter = ({
  onSelectFilter,
  onRemoveFilter,
  selectedFilters,
  onResetFilter,
  categories,
  attributes,
  onFilter,
}: ApplicationListFilterProps) => {
  const options = useMemo(() => {
    const skills = attributes?.find(attribute => attribute.name === skills_name);

    const skillsByGroup = skills?.items?.reduce((acc, skill) => {
      const itemGroups = skills?.itemGroups?.find(group => group?.key === skill.groupName);
      if (itemGroups) {
        itemGroups?.categoryIds?.forEach(categoryId => {
          acc[categoryId] = [...(acc[categoryId] || []), skill];
        });
      }
      return acc;
    }, {} as SkillsByGroup);
    return [
      ...filterOptions,
      {
        title: '職種',
        subtitle: '職種は最大3件設定出来ます',
        value: 'profession',
        columns: 2 as 1 | 2,
        children: [
          ...(categories?.map(category => ({
            label: translations.categories[category.name as keyof typeof translations.categories],
            value: category.name,
            groupName: 'profession',
            columns: 1 as 1 | 2,
          })) || []),
        ],
      },
      {
        title: 'スキル',
        subtitle: 'スキルは最大10件設定出来ます',
        value: 'skills',
        columns: 2 as 1 | 2,
        children: [
          ...(Object.keys(skillsByGroup || {})?.map(key => ({
            label: translations.categories[key as keyof typeof translations.categories],
            value: key,
            columns: 2 as 1 | 2,
            groupName: 'skills',
            children: skillsByGroup?.[key]?.map(skill => ({
              label: skill.value,
              value: skill.key,
              groupName: 'skills',
            })),
          })) || []),
        ],
      },
    ];
  }, [attributes, categories]);

  const defaultSelectedFilters = selectedFilters?.map(filter => ({
    label: filter.label,
    key: filter.value,
    value: filter.value,
  }));

  console.log('selectedFilters', selectedFilters);
  console.log('defaultSelectedFilters', defaultSelectedFilters);

  const onCheckboxSelected = (data: FilterChild, selected: FilterChild[]) => {
    if (selected.find(item => item.value === data.value)) {
      console.log('remove', {
        command: filterCommands[data.groupName as keyof typeof filterCommands],
        fields: filterFields[data.groupName as keyof typeof filterFields],
        groupName: data.groupName || '',
        label: data.label,
        value: data.value,
      });
      onRemoveFilter({
        command: filterCommands[data.groupName as keyof typeof filterCommands],
        fields: filterFields[data.groupName as keyof typeof filterFields],
        groupName: data.groupName || '',
        label: data.label,
        value: data.value,
      });
      return;
    }
    if (getLimits(data.groupName as keyof typeof limits, selected)) {
      return;
    }
    onSelectFilter({
      command: filterCommands[data?.groupName as keyof typeof filterCommands],
      fields: filterFields[data?.groupName as keyof typeof filterFields],
      groupName: data?.groupName || '',
      label: data?.label,
      value: data?.value,
    });
    return;
  };

  const isGroupLimitReached = (groupName?: string) => {
    if (!groupName) return false;
    return getLimits(groupName as keyof typeof limits, selectedFilters);
  };

  return (
    <div className="filter-search-modal">
      <div className="filter-header">
        <a className="filter-header-back-button" href={routes.positions}>
          <span className="material-symbols-outlined">arrow_back</span>
        </a>
        <Typography weight="bold" size="L" className="filter-header-title">
          検索条件を設定
        </Typography>
        <div />
      </div>
      <FilterList
        //todo: fix remote value type
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-ignore
        options={options}
        defaultSelectedFilters={defaultSelectedFilters}
        resetButtonLabel="条件解除"
        submitButtonLabel="検索"
        onResetFilters={onResetFilter}
        onApplyFilters={onFilter}
        onCheckboxSelected={onCheckboxSelected}
      >
        {/* eslint-disable-next-line @typescript-eslint/no-unused-vars */}
        {({defaultBlocks: {Checkbox: _, ResetButton, ...defaultBlocksRest}}) => {
          return {
            blocks: {
              ...defaultBlocksRest,
              Checkbox: props => (
                <Checkbox {...props} disabled={!props.checked && isGroupLimitReached(props.child.groupName)} />
              ),
              ResetButton: props => (
                <Button {...props} fill="fill0" isDisabled={!selectedFilters?.length}>
                  条件解除
                </Button>
              ),
            },
          };
        }}
      </FilterList>
    </div>
  );
};
