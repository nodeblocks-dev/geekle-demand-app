import './styles.css';

import {Typography} from '@basaldev/blocks-frontend-framework';
import {Settings} from '@nodeblocks/frontend-settings-block';

import {routes} from '../../routes';

export type SettingsPageProps = {
  onRedirect: (path: string) => void;
  email: string;
};

export const SettingsPage = ({onRedirect, email}: SettingsPageProps) => {
  return (
    <div className="settings-page-container">
      <div className="settings-page-title">
        <Typography size="2XL" weight="bold">
          設定
        </Typography>
      </div>
      <Settings
        title="アカウント情報"
        items={[
          {
            icon: 'mail_outline',
            onClick: () => {
              onRedirect(routes.settingsChangeEmail);
            },
            title: `メールアドレス\n${email}`,
          },
          {
            icon: 'lock',
            onClick: () => onRedirect(routes.settingsChangePassword),
            title: `パスワード\n・・・・・・・・・・・`,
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
      <div className="settings-page-footer">
        <a href={routes.settingsDeactivateAccount} className="settings-page-cancellation-button">
          <span className="material-symbols-outlined">waving_hand</span>
          <Typography color="low-emphasis" size="S">
            退会手続き
          </Typography>
        </a>
      </div>
    </div>
  );
};
