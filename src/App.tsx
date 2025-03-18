import {MatchingAppDomain} from '@basaldev/nodeblocks-frontend-domain-matching-app';
import React from 'react';
import {toast, ToastContainer} from 'react-toastify';

import {AsideBar} from './components/AsideBar';
import {ConfirmEmailModal} from './components/ConfirmEmailModal';
import {Footer} from './components/Footer';
import {LoadingScreen} from './components/LoadingScreen';
import {NavBar} from './components/NavBar';
import {errorMessages, pageSize, skills_name, successMessages} from './constants';
import {serviceEndpoints} from './constants/env';
import {HomePage} from './pages/Home';
import {ResetPasswordPage} from './pages/ResetPassword';
import {ResetPasswordSubmitPage} from './pages/ResetPasswordSubmit';
import {ResetPasswordSuccessPage} from './pages/ResetPasswordSuccess';
import {SigninPage} from './pages/Signin';
import {SignUpPage} from './pages/Signup';
import {SignupWizard} from './pages/SignupWizard';
import {routes, SignUpWizardRoutes} from './routes';
import {CustomProduct} from './types/product';
import {CustomUser, UpdateUser, UserCustomFields} from './types/user';
import {debounce, getErrorMessage} from './utils/common';

const emptyNavigationPaths = ['login', 'sign_up', 'sign_up_wizard'];

function App() {
  return (
    <MatchingAppDomain<UserCustomFields>
      applicationType={['demand']}
      serviceEndpoints={serviceEndpoints}
      sessionType="local_storage"
      defaultWizardPage="base-info"
      attributesName={skills_name}
      loggedInRedirectUrl={routes.page}
      logoutRedirectUrl={routes.login}
      notLoggedInRedirect={routes.home}
      pageSize={pageSize}
      verifiedEmailUrl={routes.signUpWizard('base-info')}
    >
      {({state, middleware}) => {
        if (import.meta.env.DEV) {
          console?.log?.('state', state);
          console?.log?.('middleware', middleware);
        }
        let Page = null;
        const isLoggedIn = middleware.isLoggedIn();

        switch (state.currentPage) {
          case 'home': {
            Page = (
              <HomePage
                attributes={state.attributes || []}
                products={(state.homeProducts || []) as unknown as CustomProduct[]}
                onRedirect={middleware.redirect}
              />
            );
            break;
          }
          case 'my_page': {
            Page = <div>My Page</div>;
            break;
          }
          case 'login': {
            Page = (
              <SigninPage
                error={getErrorMessage(state.errors)}
                isLoading={state.isLoading}
                onLogin={middleware.onActionLogin}
                intendedUrl={state.intendedUrl}
                onRedirect={middleware.redirect}
                onSuccess={middleware.onSuccessLogin}
              />
            );
            break;
          }
          case 'sign_up': {
            const onSignUp = async (email: string, password: string, termsOfUse: boolean, privacyPolicy: boolean) => {
              if (!email || !password) {
                middleware.updateState('errors', [
                  {
                    code: 'ALL_FIELDS_REQUIRED',
                    error: new Error(errorMessages.ALL_FIELDS_REQUIRED),
                    message: errorMessages.ALL_FIELDS_REQUIRED,
                  },
                ]);
                return false;
              }
              if (!privacyPolicy || !termsOfUse) {
                middleware.updateState('errors', [
                  {
                    code: 'TERMS_AND_PRIVACY_POLICY_REQUIRED',
                    error: new Error(errorMessages.TERMS_AND_PRIVACY_POLICY_REQUIRED),
                    message: errorMessages.TERMS_AND_PRIVACY_POLICY_REQUIRED,
                  },
                ]);
                return false;
              }
              await middleware.onActionSignUp({email, password, privacyPolicy, termsOfUse});
              return true;
            };

            Page = (
              <SignUpPage error={getErrorMessage(state.errors)} onRedirect={middleware.redirect} onSignUp={onSignUp} />
            );
            break;
          }
          case 'verify_email_success': {
            debounce(() => toast.success(successMessages.VERIFY_EMAIL_SUCCESS));
            Page = <LoadingScreen />;
            break;
          }
          case 'sign_up_wizard': {
            const page = state.signUpWizardPage as SignUpWizardRoutes;

            const onUpdate = async (values: UpdateUser) => {
              const res = await middleware.onUpdateUser({
                ...values,
                customFields: {
                  ...values.customFields,
                  ...(page === 'salary' ? {is_signup_wizard_complete: true} : {}),
                  //todo: adapter `rest` all values, so it should be nullefied
                  years_experience: {
                    ...state?.categories?.reduce((acc, category) => {
                      return {
                        ...acc,
                        [category.name]: null,
                      };
                    }, {}),
                    ...values.customFields?.years_experience,
                  },
                } satisfies UpdateUser['customFields'],
              });
              if (res && page === 'salary') {
                toast.success(successMessages.SIGNUP_WIZARD_SUCCESS);
              }
              if (!res) {
                toast.error(getErrorMessage(state.errors));
                return false;
              }
              return true;
            };

            Page = (
              <SignupWizard
                onRedirect={middleware.redirect}
                categories={state.categories || []}
                attributes={state.attributes || []}
                onUpdate={onUpdate}
                user={state.loggedInUser as CustomUser}
                page={page}
              />
            );
            break;
          }
          case 'reset_password_request': {
            const onResetPassword = async (email: string) => {
              const res = await middleware.onRequestPasswordChange(email);
              if (res) {
                toast.success(successMessages.PASSWORD_RESET_REQUESTED);
                middleware.redirect(routes.login);
              } else {
                toast.error(getErrorMessage(state.errors));
              }
            };

            Page = <ResetPasswordPage onResetPassword={onResetPassword} />;
            break;
          }
          case 'reset_password_submit': {
            const onSubmitResetPassword = async (password: string, repeatPassword: string) => {
              if (!password || !repeatPassword) {
                toast.error(errorMessages.ALL_FIELDS_REQUIRED);
                return;
              }
              if (password !== repeatPassword) {
                toast.error(errorMessages.PASSWORD_NOT_MATCH);
                return;
              }
              const res = await middleware.onResetPasswordSubmit({
                password,
                token: state.resetPasswordToken,
              });
              if (res) {
                middleware.redirect(routes.resetPasswordSuccess);
              } else {
                toast.error(getErrorMessage(state.errors));
              }
            };
            Page = <ResetPasswordSubmitPage onSubmitResetPassword={onSubmitResetPassword} />;
            break;
          }
          case 'reset_password_success': {
            const onRedirect = () => {
              middleware.redirect(routes.login);
            };

            Page = <ResetPasswordSuccessPage onRedirect={onRedirect} />;
            break;
          }
        }

        const onToggleMenu = () => {
          middleware.onActionToggleMenu(!state.isMenuOpen);
        };

        const backButton =
          state.currentPage === 'reset_password_request'
            ? {
                title: 'パスワードを再設定',
                onClick: () => {
                  middleware.redirect(routes.login);
                },
              }
            : undefined;

        return (
          <React.Fragment>
            {state.loggedInUser?.email && !state.loggedInUser?.emailVerified && (
              <ConfirmEmailModal open={true} email={state.loggedInUser?.email} />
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
            <AsideBar isMenuOpen={state.isMenuOpen} setIsMenuOpen={onToggleMenu} isLoggedIn={isLoggedIn} />
            <NavBar
              onToggleMenu={onToggleMenu}
              isLoggedIn={isLoggedIn}
              onRedirect={middleware.redirect}
              hideLinks={emptyNavigationPaths.includes(state.currentPage)}
              backButton={backButton}
            />
            <main className="main-container">
              {state.isLoading && <LoadingScreen />}
              {Page}
            </main>
            <Footer hideLinks={emptyNavigationPaths.includes(state.currentPage)} />
          </React.Fragment>
        );
      }}
    </MatchingAppDomain>
  );
}

export default App;
