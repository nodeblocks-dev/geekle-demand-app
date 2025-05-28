import './styles.css';

import {Button, Typography} from '@basaldev/blocks-frontend-framework';
import {Navbar as NavbarBlock} from '@nodeblocks/frontend-navbar-block';

import {links} from '../../constants';
import {routes} from '../../routes';
import {NavMenu} from './blocks';

export type LoggedOutNavbarProps = {
  isMenuOpen: boolean;
  isLoggedIn: boolean;
  isHideLinks: boolean;
  backButton?: {
    title: string;
    onClick: () => void;
  };
  email: string;
  name: string;
  onToggleMenu: () => void;
  onLogout: () => void;
  onRedirect: (path: string) => void;
  onSuccessLogout: (to: string) => void;
};

export const NavBar = ({
  onRedirect,
  onToggleMenu,
  isLoggedIn,
  isHideLinks,
  backButton,
  isMenuOpen,
  email,
  name,
  onLogout,
  onSuccessLogout,
}: LoggedOutNavbarProps) => {
  const handleRedirect = (path: string) => () => {
    onRedirect(path);
  };

  return (
    <NavbarBlock backgroundColor={backButton?.title ? 'secondary' : 'primary'}>
      <NavbarBlock.Left>
        {backButton?.title ? (
          <div className="nav-back-button" onClick={backButton.onClick}>
            <span className="material-symbols-outlined">arrow_back</span>
          </div>
        ) : (
          <div onClick={handleRedirect(routes.home)}>
            <Typography className="text-bold-700" color="brand" type="heading" size="3XL">
              Geekle
            </Typography>
          </div>
        )}
      </NavbarBlock.Left>
      {backButton?.title && (
        <NavbarBlock.Center>
          <Typography type="heading" size="L" weight="bold">
            {backButton.title}
          </Typography>
        </NavbarBlock.Center>
      )}
      {!isHideLinks && !backButton ? (
        <NavbarBlock.Right>
          {isLoggedIn ? (
            <div className="nav-right-item-container-logged-in">
              <button onClick={handleRedirect(routes.positions)} className="nav-right-item">
                <span className="material-symbols-outlined">search</span>
                <Typography weight="bold">求人検索</Typography>
              </button>
              <button onClick={handleRedirect(routes.applications)} className="nav-right-item">
                <span className="material-symbols-outlined">front_hand</span>
                <Typography weight="bold">応募</Typography>
              </button>
              <button onClick={handleRedirect(routes.chat)} className="nav-right-item">
                <span className="material-symbols-outlined">chat_bubble_outline</span>
                <Typography weight="bold">メッセージ</Typography>
              </button>
              <NavMenu
                onToggleMenu={onToggleMenu}
                isMenuOpen={isMenuOpen}
                onRedirect={onRedirect}
                email={email}
                name={name}
                onLogout={onLogout}
                onSuccessLogout={onSuccessLogout}
                isLoggedIn={isLoggedIn}
              />
            </div>
          ) : (
            <div className="nav-right-item-container-logged-out">
              <div className="link-container">
                <a className="link" key="positions" href={routes.positions}>
                  <span className="material-symbols-outlined">search</span>
                  <span>求人検索</span>
                </a>
                <a className="link" key="job-applications" href={links.termsOfUse} target="_blank">
                  <span className="material-symbols-outlined">maps_home_work</span>
                  <span>求人掲載したい企業の方</span>
                </a>
                <a className="link" key="profile" href={links.privacyPolicy}>
                  <span className="material-symbols-outlined">privacy_tip</span>
                  <span>プライバシーポリシー</span>
                </a>
              </div>
              <Button className="nav-bar-button" size="XS" onClick={handleRedirect(routes.login)}>
                ログイン
              </Button>
              <Button
                className="nav-bar-button"
                textEmphasis
                size="XS"
                fill="fill"
                onClick={handleRedirect(routes.signUp)}
              >
                無料登録
              </Button>
              <NavMenu
                onToggleMenu={onToggleMenu}
                isMenuOpen={isMenuOpen}
                onRedirect={onRedirect}
                email={email}
                name={name}
                onLogout={onLogout}
                onSuccessLogout={onSuccessLogout}
                isLoggedIn={isLoggedIn}
              />
            </div>
          )}
        </NavbarBlock.Right>
      ) : (
        <NavbarBlock.Right>
          <div className="empty-right-item" />
        </NavbarBlock.Right>
      )}
    </NavbarBlock>
  );
};
