import {MatchingAppDomain} from '@nodeblocks/matching-app-domain';
import React from 'react';
import {toast, ToastContainer} from 'react-toastify';

import {AsideBar} from './components/AsideBar';
import {ClearStateErrors} from './components/ClearStateErrors';
import {ConfirmEmailModal} from './components/ConfirmEmailModal';
import {Effects} from './components/Effects';
import {Footer} from './components/Footer';
import {LoadingScreen} from './components/LoadingScreen';
import {NavBar} from './components/NavBar';
import {pageSize, skills_name} from './constants';
import {serviceEndpoints} from './constants/env';
import {
  ChangeEmailSettingsPage,
  ChangePasswordSettingsPage,
  DeactivateAccountPage,
  DeactivateAccountSuccessPage,
  ErrorPage,
  HomePage,
  LoginPage,
  MessagesPageContainer,
  MyPage,
  OrdersPage,
  OrganizationProductsListPage,
  OrganizationShowPage,
  PositionsFilterPage,
  PositionShowPage,
  PositionsListPage,
  ResetPasswordRequestPage,
  ResetPasswordSubmitPage,
  ResetPasswordSuccessPage,
  SignUpPage,
  SignUpWizardPage,
  TopicsPageContainer,
  UserSettingsPage,
  UserUpdatePage,
  VerifyEmailSuccessPage,
} from './containers';
import {routes, SignUpWizardRoutes} from './routes';
import {AppState, TopicCustomFields} from './types/common';
import {OrderCustomFields} from './types/order';
import {OrganizationCustomFields} from './types/organization';
import {ProductCustomFields} from './types/product';
import {UserCustomFields} from './types/user';
import cx from './utils/cx';

const invertNavBar = [
  'change_email_settings',
  'change_password_settings',
  'reset_password_request',
  'deactivate_account',
  'deactivate_account_success',
  'messages_list',
];

const invertBackButtonData = (
  onRedirect: (path: string) => void,
  state: AppState,
): Record<string, {title: string; onClick: () => void}> => ({
  change_email_settings: {
    title: 'メールアドレスを変更',
    onClick: () => {
      onRedirect(routes.settings);
    },
  },
  change_password_settings: {
    title: 'パスワードを再設定',
    onClick: () => {
      onRedirect(routes.settings);
    },
  },
  deactivate_account: {
    title: '退会手続き',
    onClick: () => {
      onRedirect(routes.settings);
    },
  },
  reset_password_request: {
    title: 'パスワードを再設定',
    onClick: () => {
      onRedirect(routes.settings);
    },
  },
  messages_list: {
    title: state.topics.find(topic => topic.id === state.topicId)?.name || '-',
    onClick: () => {
      onRedirect(routes.chat);
    },
  },
});

const emptyNavigationPaths = ['login', 'sign_up', 'sign_up_wizard'];
const footerSpacerPaths = ['position_show'];

function App() {
  return (
    <MatchingAppDomain<
      OrderCustomFields,
      OrganizationCustomFields,
      ProductCustomFields,
      TopicCustomFields,
      UserCustomFields
    >
      applicationType={['demand']}
      serviceEndpoints={serviceEndpoints}
      sessionType="local_storage"
      defaultWizardPage={'base-info' satisfies SignUpWizardRoutes}
      attributesName={skills_name}
      loggedInRedirectUrl={routes.page}
      logoutRedirectUrl={routes.login}
      notLoggedInRedirect={routes.login}
      pageSize={pageSize}
      verifiedEmailUrl={routes.signUpWizard('base-info')}
    >
      {({state, middleware, updateState}) => {
        if (import.meta.env.DEV) {
          console?.log?.('state', state);
          console?.log?.('middleware', middleware);
        }
        let Page = null;
        const isLoggedIn = middleware.isLoggedIn();

        switch (state.currentPage) {
          case 'home': {
            Page = HomePage(state, middleware);
            break;
          }
          case 'my_page': {
            Page = MyPage(state, middleware);
            break;
          }
          case 'topics_list': {
            Page = <TopicsPageContainer state={state} middleware={middleware} updateState={updateState} />;
            break;
          }
          case 'messages_list': {
            Page = <MessagesPageContainer state={state} middleware={middleware} updateState={updateState} />;
            break;
          }
          case 'positions_list': {
            Page = PositionsListPage(state, middleware);
            break;
          }
          case 'positions_filter': {
            Page = PositionsFilterPage(state, middleware, updateState);
            break;
          }
          case 'position_show': {
            Page = PositionShowPage(state, middleware);
            break;
          }
          case 'organization_show': {
            Page = OrganizationShowPage(state, middleware);
            break;
          }
          case 'organization_products_list': {
            Page = OrganizationProductsListPage(state, middleware);
            break;
          }
          case 'orders': {
            Page = OrdersPage(state, middleware);
            break;
          }
          case 'login': {
            Page = LoginPage(state, middleware);
            break;
          }
          case 'sign_up': {
            Page = SignUpPage(state, middleware, updateState);
            break;
          }
          case 'verify_email_success': {
            Page = VerifyEmailSuccessPage(toast);
            break;
          }
          case 'sign_up_wizard': {
            Page = SignUpWizardPage(state, middleware, toast);
            break;
          }
          case 'reset_password_request': {
            Page = ResetPasswordRequestPage(state, middleware, toast);
            break;
          }
          case 'reset_password_submit': {
            Page = ResetPasswordSubmitPage(state, middleware, toast);
            break;
          }
          case 'reset_password_success': {
            Page = ResetPasswordSuccessPage(middleware);
            break;
          }
          case 'user_update': {
            Page = UserUpdatePage(middleware);
            break;
          }
          case 'user_settings': {
            Page = UserSettingsPage(state, middleware);
            break;
          }
          case 'change_email_settings': {
            Page = ChangeEmailSettingsPage(state, middleware, toast);
            break;
          }
          case 'change_password_settings': {
            Page = ChangePasswordSettingsPage(state, middleware, toast);
            break;
          }
          case 'deactivate_account': {
            Page = DeactivateAccountPage(middleware);
            break;
          }
          case 'deactivate_account_success': {
            Page = DeactivateAccountSuccessPage(middleware);
            break;
          }

          default: {
            Page = ErrorPage(state);
            break;
          }
        }

        const onToggleMenu = () => {
          middleware.onActionToggleMenu(!state.isMenuOpen);
        };

        const backButton = invertNavBar.includes(state.currentPage)
          ? {
              ...invertBackButtonData(middleware.redirect, state)[
                state.currentPage as keyof typeof invertBackButtonData
              ],
            }
          : undefined;

        const onClearErrors = () => {
          updateState('errors', []);
        };

        return (
          <React.Fragment>
            {window && <Effects toast={toast} state={state} middleware={middleware} />}
            <ClearStateErrors currentPage={state.currentPage} onClear={onClearErrors} />
            {state.sessionState?.userId && state.loggedInUser && !state.loggedInUser?.emailVerified && (
              <ConfirmEmailModal open={true} email={state.loggedInUser?.email || ''} />
            )}
            <ToastContainer
              position="top-center"
              autoClose={3000}
              hideProgressBar
              newestOnTop={false}
              closeOnClick={true}
              closeButton={false}
              rtl={false}
              pauseOnFocusLoss
              draggable={false}
              pauseOnHover
              icon={false}
              limit={3}
              toastClassName="toast-container"
            />
            <AsideBar
              isMenuOpen={state.isMenuOpen}
              setIsMenuOpen={onToggleMenu}
              isLoggedIn={isLoggedIn}
              userName={state.loggedInUser?.name || ''}
            />
            <NavBar
              onToggleMenu={onToggleMenu}
              backButton={backButton}
              isHideLinks={emptyNavigationPaths.includes(state.currentPage)}
              isMenuOpen={state.isMenuOpen}
              isLoggedIn={isLoggedIn}
              email={state.loggedInUser?.email || ''}
              name={state.loggedInUser?.name || ''}
              onLogout={middleware.onActionLogout}
              onRedirect={middleware.redirect}
              onSuccessLogout={middleware.onSuccessLogout}
            />
            <main className={cx('main-container', invertNavBar.includes(state.currentPage) && 'main-container-invert')}>
              {(state.isLoading || state.currentPage === 'launch_screen') && <LoadingScreen />}
              {Page}
            </main>
            <Footer
              includeSpacer={footerSpacerPaths.includes(state.currentPage)}
              isHideLinks={emptyNavigationPaths.includes(state.currentPage)}
            />
          </React.Fragment>
        );
      }}
    </MatchingAppDomain>
  );
}

export default App;
