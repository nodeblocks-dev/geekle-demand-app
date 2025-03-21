import {Tab} from '@basaldev/blocks-frontend-framework';

export type OrganizationTabsProps = {
  productsCount: number;
  onRedirect: () => void;
  activeTab: 'organization' | 'list';
};

export const OrganizationTabs = ({productsCount, onRedirect, activeTab}: OrganizationTabsProps) => {
  return (
    <Tab
      tabWidth="stretch"
      tabs={[
        {label: '企業情報', key: 'organization'},
        {label: `募集中の求人 ${productsCount}件`, key: 'list'},
      ]}
      currentTab={activeTab}
      onTabChange={onRedirect}
    />
  );
};
