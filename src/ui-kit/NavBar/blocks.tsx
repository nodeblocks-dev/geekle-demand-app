import {Menu, MenuContainer, MenuItemHeader} from '@basaldev/blocks-frontend-framework';
import {Avatar, MenuItem} from '@basaldev/blocks-frontend-framework';
import React, {useEffect} from 'react';

import {routes} from '../../routes';

type NavMenuDesktopProps = {
  onToggleMenu: () => void;
  isMenuOpen: boolean;
  onRedirect: (path: string) => void;
  email: string;
  name: string;
  onLogout: () => void;
  onSuccessLogout: (to: string) => void;
  isLoggedIn: boolean;
};

export const NavMenu = ({
  onToggleMenu,
  onRedirect,
  email,
  name,
  onLogout,
  onSuccessLogout,
  isMenuOpen,
  isLoggedIn,
}: NavMenuDesktopProps) => {
  useEffect(() => {
    //todo: we need to fix menu component to close when clicking outside of the avatar and menu
    const handleClickOutside = (event: MouseEvent) => {
      if (window.innerWidth < 1280) return;
      const target = event.target as HTMLElement;
      if (isMenuOpen && !target.closest('.nav-menu-user-avatar') && !target.closest('.popover-nav-menu-user-avatar')) {
        onToggleMenu();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen, onToggleMenu]);

  const handleLogout = () => {
    onLogout();
    onSuccessLogout(routes.login);
  };

  return (
    <React.Fragment>
      <button className="nav-menu-button-mobile" onClick={onToggleMenu}>
        <span className="material-symbols-outlined">menu</span>
      </button>
      {isLoggedIn && (
        <React.Fragment>
          <div className="nav-menu-user-avatar" onClick={onToggleMenu}>
            <Avatar avatarSize="medium" />
          </div>
          <MenuContainer>
            <Menu
              isMenuOpen={isMenuOpen}
              items={[
                <MenuItemHeader key="header" email={email} name={name} />,
                <MenuItem
                  key="profile-settings"
                  onClick={() => {
                    onRedirect(routes.profile);
                    onToggleMenu();
                  }}
                  onNavigate={() => {}}
                  text="プロフィール"
                />,
                <MenuItem
                  key="account-settings"
                  onClick={() => {
                    onRedirect(routes.settings);
                    onToggleMenu();
                  }}
                  onNavigate={() => {}}
                  text="アカウント設定"
                />,
                <MenuItem
                  key="logout"
                  onClick={() => {
                    handleLogout();
                    onToggleMenu();
                  }}
                  onNavigate={() => {}}
                  text="ログアウト"
                />,
              ]}
              placement="right-end"
              onMenuOpenUpdate={function Ua() {}}
              onNavigate={function Ua() {}}
              size="wide"
              anchorToClassName={'nav-menu-user-avatar'}
            />
          </MenuContainer>
        </React.Fragment>
      )}
    </React.Fragment>
  );
};
