import './styles.css';

import {Typography} from '@basaldev/blocks-frontend-framework';
import {Settings} from '@nodeblocks/frontend-settings-block';

import {routes} from '../../routes';

export type UserUpdatePageProps = {
  onRedirect: (url: string) => void;
};

export const UserUpdatePage = ({onRedirect}: UserUpdatePageProps) => {
  return (
    <div className="user-update-page-container">
      <div className="user-update-title">
        <Typography size="2XL" weight="bold">
          プロフィール
        </Typography>
      </div>
      <Settings
        title="企業に提出するプロフィール"
        items={[
          {
            icon: 'mood',
            onClick: () => {
              onRedirect(routes.signUpWizard('base-info', true));
            },
            title: '基本情報',
          },
          {
            icon: 'business_center',
            onClick: () => onRedirect(routes.signUpWizard('experience', true)),
            title: '職務経歴',
          },
          {
            icon: 'menu_book',
            onClick: () => onRedirect(routes.signUpWizard('salary', true)),
            title: '希望条件',
          },
        ]}
      >
        {({defaultBlocks, settings}) => {
          return {
            blocks: {
              ...defaultBlocks,
            },
            settings: {
              ...settings,
            },
          };
        }}
      </Settings>
    </div>
  );
};
