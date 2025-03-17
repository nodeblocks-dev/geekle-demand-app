import {SideNavigation} from '@nodeblocks/frontend-side-navigation-block';
import React from 'react';

export type MatchingAppSideNavigationProps = {
  isMenuOpen: boolean;
  setIsMenuOpen: (isOpen: boolean) => void;
  isLoggedIn?: boolean;
};

export const AsideBar = ({isMenuOpen, setIsMenuOpen, isLoggedIn}: MatchingAppSideNavigationProps) => {
  return (
    <SideNavigation isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen}>
      <SideNavigation.Items>
        {!isLoggedIn && (
          <React.Fragment>
            <a key="positions" href="/positions">
              <span className="material-symbols-outlined">search</span>
              <span>求人検索</span>
            </a>
            <a key="job-applications" href="/job-applications">
              <span className="material-symbols-outlined">maps_home_work</span>
              <span>求人掲載したい企業の方</span>
            </a>
            <a key="profile" href="/profile">
              <span className="material-symbols-outlined">privacy_tip</span>
              <span>プライバシーポリシー</span>
            </a>
          </React.Fragment>
        )}
        {isLoggedIn && (
          <>
            <a key="positions" href="/positions">
              <span className="material-symbols-outlined">search</span>
              <span>求人検索</span>
            </a>
            <a key="job-applications" href="/job-applications">
              <span className="material-symbols-outlined">front_hand</span>
              <span>応募・お気に入り</span>
            </a>
            <a key="profile" href="/profile">
              <span className="material-symbols-outlined">person</span>
              <span>プロフィール</span>
            </a>
            <a key="settings" href="/settings">
              <span className="material-symbols-outlined">settings</span>
              <span>設定</span>
            </a>
            <a key="settings" href="/logout">
              <span className="material-symbols-outlined">logout</span>
              <span>ログアウト</span>
            </a>
          </>
        )}
      </SideNavigation.Items>
    </SideNavigation>
  );
};
