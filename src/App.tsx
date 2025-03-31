import {type api} from '@basaldev/blocks-frontend-sdk';
import {MatchingAppDomain} from '@nodeblocks/matching-app-domain';
import React from 'react';
import {toast, ToastContainer} from 'react-toastify';

import {AsideBar} from './components/AsideBar';
import {ConfirmEmailModal} from './components/ConfirmEmailModal';
import {Footer} from './components/Footer';
import {LoadingScreen} from './components/LoadingScreen';
import {NavBar} from './components/NavBar';
import {errorMessages, pageSize, skills_name, successMessages} from './constants';
import {serviceEndpoints} from './constants/env';
import ApplicationList from './pages/ApplicationList';
import {ApplicationListFilter} from './pages/ApplicationListFilter';
import {ApplicationPage} from './pages/ApplicationPage';
import {AppliedPage} from './pages/AppliedPage';
import {ChatPage} from './pages/ChatPage';
import {ErrorPage} from './pages/Error';
import {HomePage} from './pages/Home';
import {MyPage} from './pages/MyPage';
import {OrganiztionApplications} from './pages/OrganizationApplications';
import {OrganizationPage} from './pages/OrganizationPage';
import {ResetPasswordPage} from './pages/ResetPassword';
import {ResetPasswordSubmitPage} from './pages/ResetPasswordSubmit';
import {ResetPasswordSuccessPage} from './pages/ResetPasswordSuccess';
import {SettingsChangeEmailPage} from './pages/SettingsChangeEmailPage';
import {SettingsChangePasswordPage} from './pages/SettingsChangePasswordPage';
import {SettingsDeactivatePage} from './pages/SettingsDeactivatePage';
import {SettingsDeactivateSuccessPage} from './pages/SettingsDeactivateSuccess';
import {SettingsPage} from './pages/SettingsPage';
import {SigninPage} from './pages/Signin';
import {SignUpPage} from './pages/Signup';
import {SignupWizard} from './pages/SignupWizard';
import {UserUpdatePage} from './pages/UserUpdatePage';
import {routes, SignUpWizardRoutes} from './routes';
import {OrganizationCustomFields} from './types/organization';
import {ProductCustomFields} from './types/product';
import {UpdateUser, UserCustomFields} from './types/user';
import {getErrorMessage} from './utils/common';
import cx from './utils/cx';

const invertNavBar = [
  'change_email_settings',
  'change_password_settings',
  'reset_password_request',
  'deactivate_account',
  'deactivate_account_success',
];

const invertBackButtonData = (
  onRedirect: (path: string) => void,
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
});

const emptyNavigationPaths = ['login', 'sign_up', 'sign_up_wizard'];

function App() {
  return (
    <MatchingAppDomain<unknown, OrganizationCustomFields, ProductCustomFields, unknown, UserCustomFields>
      applicationType={['demand']}
      serviceEndpoints={serviceEndpoints}
      sessionType="local_storage"
      defaultWizardPage={'base-info' satisfies SignUpWizardRoutes}
      attributesName={skills_name}
      loggedInRedirectUrl={routes.page}
      logoutRedirectUrl={routes.login}
      notLoggedInRedirect={routes.home}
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
            Page = (
              <HomePage
                attributes={state.attributes || []}
                products={state.homeProducts || []}
                onRedirect={middleware.redirect}
              />
            );
            break;
          }
          case 'my_page': {
            Page = <MyPage products={state.homeProducts || []} onRedirect={middleware.redirect} />;
            break;
          }
          case 'topics_list': {
            Page = <ChatPage topics={state.topics || []} />;
            break;
          }
          case 'positions_list': {
            const onGetMore = async () => {
              if (!state.pagination?.products?.nextToken || !state.pageSize?.productsList) {
                return;
              }
              await middleware.onGetMoreProducts(state.pagination?.products?.nextToken, state.pageSize?.productsList);
            };

            Page = (
              <ApplicationList
                products={state.products || []}
                onRedirect={middleware.redirect}
                onFilter={middleware.onFilterProducts}
                selectedFilters={state.searchFilter?.selectedFilters || []}
                onUpdateFilter={middleware.onChangeSearchFilter}
                onRemoveFilter={middleware.onRemoveSelectedFilter}
                onGetMore={onGetMore}
                searchText={state.searchFilter?.keyword || ''}
                totalCount={state.pagination?.products?.total || 0}
              />
            );
            break;
          }
          case 'positions_filter': {
            const onResetFilters = () => {
              updateState('searchFilter', {
                keyword: '',
                keywordQuery: '',
                filterQuery: '',
                selectedFilters: [],
              });
            };

            Page = (
              <ApplicationListFilter
                onSelectFilter={middleware.onSelectFilter}
                onRemoveFilter={middleware.onRemoveSelectedFilter}
                selectedFilters={state.searchFilter?.selectedFilters || []}
                onResetFilter={onResetFilters}
                onRedirect={middleware.redirect}
                categories={state.categories || []}
                attributes={state.attributes || []}
              />
            );
            break;
          }
          case 'position_show': {
            const product = state.product;
            if (!product?.id) {
              Page = <LoadingScreen />;
              break;
            }

            const onApply = async (product: api.ProductResponse<ProductCustomFields>) => {
              if (!state.loggedInUser) {
                middleware.redirect(routes.login);
                return;
              }
              if (!state.loggedInUser.email) {
                toast.error(errorMessages.COMMON_ERROR);
                return;
              }
              await middleware.onCreateOrder(product.organizationId, {
                customer: {
                  addressLine1: state.loggedInUser.addressLine1 || '-',
                  addressLine2: state.loggedInUser.addressLine2 || '-',
                  email: state.loggedInUser.email,
                  name: state.loggedInUser.name || '-',
                  nameKana: state.loggedInUser.customFields?.katakana_name || '-',
                  phone: state.loggedInUser.phoneNumber || '-',
                },
                items: [
                  {
                    productId: product.id,
                    quantity: 1,
                    variantId: product.variants[0].id,
                  },
                ],
              });
            };

            Page = (
              <ApplicationPage
                product={product}
                onRedirect={middleware.redirect}
                isLoggedIn={middleware.isLoggedIn()}
                onApply={onApply}
              />
            );
            break;
          }
          case 'organization_show': {
            const organization = state.organization;
            if (!organization?.id) {
              Page = <LoadingScreen />;
              break;
            }

            Page = (
              <OrganizationPage
                organizationProductsCount={state.organizationProductsCount}
                organization={organization}
                onRedirect={middleware.redirect}
              />
            );
            break;
          }
          case 'organization_products_list': {
            const onGetMore = async () => {
              if (!state.pagination?.products?.nextToken || !state.pageSize?.organizationApplicationList) {
                return;
              }

              await middleware.onGetMoreProducts(
                state.pagination?.products?.nextToken,
                state.pageSize?.organizationApplicationList,
              );
            };
            Page = (
              <OrganiztionApplications
                organizationProductsCount={state.organizationProductsCount}
                products={state.organizationProducts || []}
                onRedirect={middleware.redirect}
                onGetMore={onGetMore}
              />
            );
            break;
          }
          case 'orders': {
            const onGetMore = async () => {
              if (!state.pagination?.orders?.nextToken || !state.pageSize?.ordersList) {
                return;
              }
              await middleware.onGetMoreOrders(state.pagination?.orders?.nextToken, state.pageSize?.ordersList);
            };
            Page = (
              <AppliedPage
                orders={state.ordersForUser || []}
                onFilter={middleware.onFilterOrders}
                onUpdateFilter={middleware.onChangeSearchFilter}
                searchText={state.searchFilter?.keyword || ''}
                onRedirect={middleware.redirect}
                onGetMore={onGetMore}
              />
            );
            break;
          }
          case 'login': {
            const onLogin = async (email: string, password: string) => {
              const result = await middleware.onActionLogin({email, password});
              if (result?.ok) {
                middleware.onSuccessLogin(state.intendedUrl || routes.applications);
                return;
              }
              //todo: fix types
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              //@ts-ignore
              if (result?.error?.response?.data?.innerError?.code === 'user_is_locked') {
                middleware.redirect(routes.blocked);
                return;
              }
            };

            Page = (
              <SigninPage
                error={getErrorMessage(state.errors)}
                isLoading={state.isLoading}
                onLogin={onLogin}
                intendedUrl={state.intendedUrl}
                onRedirect={middleware.redirect}
              />
            );
            break;
          }
          case 'sign_up': {
            const onSignUp = async (email: string, password: string, termsOfUse: boolean, privacyPolicy: boolean) => {
              if (!email || !password) {
                updateState('errors', [
                  {
                    code: 'ALL_FIELDS_REQUIRED',
                    error: new Error(errorMessages.ALL_FIELDS_REQUIRED),
                    message: errorMessages.ALL_FIELDS_REQUIRED,
                  },
                ]);
                return false;
              }
              if (!privacyPolicy || !termsOfUse) {
                updateState('errors', [
                  {
                    code: 'TERMS_AND_PRIVACY_POLICY_REQUIRED',
                    error: new Error(errorMessages.TERMS_AND_PRIVACY_POLICY_REQUIRED),
                    message: errorMessages.TERMS_AND_PRIVACY_POLICY_REQUIRED,
                  },
                ]);
                return false;
              }
              updateState('errors', []);
              await middleware.onActionSignUp({email, password, privacyPolicy: true, termsOfUse: true});
              return true;
            };

            Page = (
              <SignUpPage error={getErrorMessage(state.errors)} onRedirect={middleware.redirect} onSignUp={onSignUp} />
            );
            break;
          }
          case 'verify_email_success': {
            const onSuccess = () => {
              toast.success(successMessages.VERIFY_EMAIL_SUCCESS);
            };
            onSuccess();
            Page = <LoadingScreen />;
            break;
          }
          case 'sign_up_wizard': {
            const page = state.signUpWizardPage as SignUpWizardRoutes;

            const onUpdate = async (values: UpdateUser) => {
              const isComplete = values.customFields?.is_signup_wizard_complete;
              const res = await middleware.onUpdateUser({
                ...values,
                customFields: {
                  ...values.customFields,
                  ...(page === 'salary' ? {is_signup_wizard_complete: true} : {}),
                  //adapter `rest` all values, so it should be nullefied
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
              if (res && page === 'salary' && !isComplete) {
                toast.success(successMessages.SIGNUP_WIZARD_SUCCESS);
              }
              if (!res) {
                toast.error(getErrorMessage(state.errors));
                return false;
              }
              return true;
            };
            const search = new URLSearchParams(window.location.search);
            const isUpdate = search.get('update') === 'true';

            Page = (
              <SignupWizard
                onRedirect={middleware.redirect}
                categories={state.categories || []}
                attributes={state.attributes || []}
                onUpdate={onUpdate}
                user={state.loggedInUser}
                page={page}
                isUpdate={isUpdate}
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
          case 'user_update': {
            Page = <UserUpdatePage onRedirect={middleware.redirect} />;
            break;
          }
          case 'user_settings': {
            Page = <SettingsPage onRedirect={middleware.redirect} email={state.loggedInUser?.email || '-'} />;
            break;
          }
          case 'change_email_settings': {
            //todo: add on success message handler
            const onSubmit = async (email: string) => {
              const res = await middleware.onChangeEmail(email);
              if (res) {
                toast.success(successMessages.EMAIL_CHANGED_REQUESTED);
                middleware.redirect(routes.settings);
              } else {
                toast.error(getErrorMessage(state.errors));
              }
            };

            Page = <SettingsChangeEmailPage email={state.loggedInUser?.email || '-'} onSubmit={onSubmit} />;
            break;
          }
          case 'change_password_settings': {
            //todo: add on success message handler
            const onPasswordChange = async (password: string, newPassword: string, repeatPassword: string) => {
              if (!state.loggedInUser?.id) {
                toast.error(errorMessages.COMMON_ERROR);
                return;
              }
              if (newPassword !== repeatPassword) {
                toast.error(errorMessages.PASSWORD_NOT_MATCH);
                return;
              }
              const res = await middleware.onChangePassword({
                id: state.loggedInUser?.id,
                newPassword: newPassword,
                password: password,
              });
              if (res) {
                toast.success(successMessages.PASSWORD_CHANGED);
                middleware.redirect(routes.settings);
              } else {
                toast.error(getErrorMessage(state.errors));
              }
            };
            Page = <SettingsChangePasswordPage onSubmit={onPasswordChange} />;
            break;
          }
          case 'deactivate_account': {
            const onDeactivate = async () => {
              await middleware.onDeactivateAccount();
            };
            Page = <SettingsDeactivatePage onSubmit={onDeactivate} />;
            break;
          }
          case 'deactivate_account_success': {
            const onRedirect = () => {
              middleware.redirect(routes.login);
            };
            Page = <SettingsDeactivateSuccessPage onRedirect={onRedirect} />;
            break;
          }
          default: {
            
            const search = new URLSearchParams(window.location.search);
            const isBlocked = search.get('blocked') === 'true';

            Page = <ErrorPage isBlocked={isBlocked} />;
            break;
          }
        }

        const onToggleMenu = () => {
          middleware.onActionToggleMenu(!state.isMenuOpen);
        };

        const backButton = invertNavBar.includes(state.currentPage)
          ? {
              ...invertBackButtonData(middleware.redirect)[state.currentPage as keyof typeof invertBackButtonData],
            }
          : undefined;

        return (
          <React.Fragment>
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
            <AsideBar isMenuOpen={state.isMenuOpen} setIsMenuOpen={onToggleMenu} isLoggedIn={isLoggedIn} />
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
              {state.isLoading && <LoadingScreen />}
              {Page}
            </main>
            <Footer isHideLinks={emptyNavigationPaths.includes(state.currentPage)} />
          </React.Fragment>
        );
      }}
    </MatchingAppDomain>
  );
}

export default App;
