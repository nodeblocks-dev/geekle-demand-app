import {Tab} from '@basaldev/blocks-frontend-framework';

export type OrganizationTabsProps = {
  productsCount: number;
  activeTab: 'organization' | 'list';
  onRedirect: () => void;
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
