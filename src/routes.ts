export type SignUpWizardRoutes = 'base-info' | 'experience' | 'skills' | 'salary';

export const routes = {
  home: '/',
  page: '/mypage',
  login: '/login',
  loginWithUrl: (url: string) => `/login?intendedUrl=${url}`,
  resetPasswordRequest: '/reset-password-request',
  resetPasswordSuccess: '/reset-password-success',
  signUp: '/sign-up',
  signIn: '/login',
  logout: '/logout',
  chat: '/messages/topics',
  positions: '/positions',
  positionsFilter: '/positions/filter',
  positiondId: (id: string) => `/positions/${id}`,
  settings: '/settings',
  profile: '/profile',
  applications: '/job-applications',
  signUpWizard: (page: SignUpWizardRoutes) => `/sign-up-wizard/${page}`,
  organizationById: (id: string) => `/organization/${id}`,
  organizationPositionsList: (id: string) => `/organization/${id}/positions`,
};
