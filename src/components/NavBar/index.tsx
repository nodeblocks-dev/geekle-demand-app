import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';
import {Navbar as NavbarBlock} from '@nodeblocks/frontend-navbar-block';
import React from 'react';

import {routes} from '../../routes';

export type LoggedOutNavbarProps = {
  onToggleMenu: () => void;
  onRedirect: (path: string) => void;
  isLoggedIn: boolean;
  hideLinks: boolean;
};

export const NavBar = ({onRedirect, onToggleMenu, isLoggedIn, hideLinks}: LoggedOutNavbarProps) => {
  const handleRedirect = (path: string) => () => {
    onRedirect(path);
  };

  return (
    <NavbarBlock>
      <NavbarBlock.Left>
        <div onClick={isLoggedIn ? handleRedirect(routes.home) : handleRedirect(routes.login)}>
          <Typography className="text-bold-700" color="brand" type="heading" size="3XL">
            Geekle
          </Typography>
        </div>
      </NavbarBlock.Left>
      {!hideLinks && (
        <NavbarBlock.Right>
          {isLoggedIn ? (
            <React.Fragment>
              <div>
                <button onClick={handleRedirect(routes.chat)}>
                  <span className="material-symbols-outlined">chat</span>
                </button>
              </div>
              <button className="nav-menu-button" onClick={onToggleMenu}>
                <span className="material-symbols-outlined">menu</span>
              </button>
            </React.Fragment>
          ) : (
            <React.Fragment>
              <div className="link-container">
                <a className="link" key="positions" href="/positions">
                  <span className="material-symbols-outlined">search</span>
                  <span>求人検索</span>
                </a>
                <a className="link" key="job-applications" href="/job-applications">
                  <span className="material-symbols-outlined">maps_home_work</span>
                  <span>求人掲載したい企業の方</span>
                </a>
                <a className="link" key="profile" href="/profile">
                  <span className="material-symbols-outlined">privacy_tip</span>
                  <span>プロフィール</span>
                </a>
              </div>
              <Button size="XS" onClick={handleRedirect(routes.login)}>
                ログイン
              </Button>
              <Button size="XS" fill="fill" onClick={handleRedirect(routes.signUp)}>
                無料登録
              </Button>
              <button className="nav-menu-button" onClick={onToggleMenu}>
                <span className="material-symbols-outlined">menu</span>
              </button>
            </React.Fragment>
          )}
        </NavbarBlock.Right>
      )}
    </NavbarBlock>
  );
};
