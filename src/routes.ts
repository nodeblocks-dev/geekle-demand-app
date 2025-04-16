export type SignUpWizardRoutes = 'base-info' | 'experience' | 'skills' | 'salary';

export const routes = {
  home: '/',
  page: '/mypage',
  login: '/login',
  blocked: '/not-found?blocked=true',
  loginWithUrl: (url: string) => `/login?intendedUrl=${url}`,
  resetPasswordRequest: '/reset-password-request',
  resetPasswordSuccess: '/reset-password-success',
  signUp: '/sign-up',
  signIn: '/login',
  logout: '/logout',
  chat: '/messages/topics',
  positions: '/positions',
  positionsFilter: '/positions/filter',
  positionId: (id: string) => `/positions/${id}`,
  profile: '/profile',
  settings: '/settings',
  applications: '/job-applications',
  signUpWizard: (page: SignUpWizardRoutes, update?: boolean) =>
    `/sign-up-wizard/${page}` + (!update ? '' : '?update=true'),
  organizationById: (id: string) => `/organization/${id}`,
  organizationPositionsList: (id: string) => `/organization/${id}/positions`,
  notFound: '/not-found',

  settingsChangeEmail: '/settings/change-email',
  settingsChangePassword: '/settings/change-password',
  settingsDeactivateAccount: '/settings/deactivate-account',
  settingsDeactivateAccountSuccess: '/settings/deactivate-account-success',
  settingsVerifyChangeEmailSuccess: '/settings/verify-change-email-success/:verifyChangeEmailToken',
};
