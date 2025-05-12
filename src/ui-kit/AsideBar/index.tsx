import './styles.css';

import {Icon} from '@basaldev/blocks-frontend-framework';
import {SideNavigation} from '@nodeblocks/frontend-side-navigation-block';
import React from 'react';

import {links} from '../../constants';
import {routes} from '../../routes';

export type MatchingAppSideNavigationProps = {
  isMenuOpen: boolean;
  isLoggedIn: boolean;
  userName?: string;
  setIsMenuOpen: (isOpen: boolean) => void;
  onLogout: () => void;
};

export const AsideBar = ({
  isMenuOpen,
  setIsMenuOpen,
  isLoggedIn,
  userName,
  onLogout,
}: MatchingAppSideNavigationProps) => {
  return (
    <SideNavigation isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen}>
      <SideNavigation.Items>
        {!isLoggedIn && (
          <React.Fragment>
            <a key="positions" href={routes.positions}>
              <span className="material-symbols-outlined">search</span>
              <span>求人検索</span>
            </a>
            <a key="terms-of-use" href={links.termsOfUse}>
              <span className="material-symbols-outlined">maps_home_work</span>
              <span>求人掲載したい企業の方</span>
            </a>
            <a key="privacy-policy" href={links.privacyPolicy}>
              <span className="material-symbols-outlined">privacy_tip</span>
              <span>プライバシーポリシー</span>
            </a>
          </React.Fragment>
        )}
        {isLoggedIn && (
          <>
            <span className="profile-icon-container">
              <Icon icon="mood" iconSize="medium" className="profile-icon" />
              <span>{userName + 'さん'}</span>
            </span>
            <a key="positions" href={routes.positions}>
              <span className="material-symbols-outlined">search</span>
              <span>求人検索</span>
            </a>
            <a key="job-applications" href={routes.applications}>
              <span className="material-symbols-outlined">front_hand</span>
              <span>応募</span>
            </a>
            <a key="profile" href={routes.profile}>
              <span className="material-symbols-outlined">person</span>
              <span>プロフィール</span>
            </a>
            <a key="settings" href={routes.settings}>
              <span className="material-symbols-outlined">settings</span>
              <span>設定</span>
            </a>
            <a key="logout" onClick={onLogout} href={'#'}>
              <span className="material-symbols-outlined">logout</span>
              <span>ログアウト</span>
            </a>
          </>
        )}
      </SideNavigation.Items>
    </SideNavigation>
  );
};
