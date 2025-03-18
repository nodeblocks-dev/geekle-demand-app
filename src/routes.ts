export type SignUpWizardRoutes = 'base-info' | 'experience' | 'skills' | 'salary';

export const routes = {
  home: '/',
  page: '/mypage',
  login: '/login',
  resetPasswordRequest: '/reset-password-request',
  resetPasswordSuccess: '/reset-password-success',
  signUp: '/sign-up',
  signIn: '/login',
  logout: '/logout',
  chat: '/messages/topics',
  positions: '/positions',
  settings: '/settings',
  profile: '/profile',
  applications: '/job-applications',
  signUpWizard: (page: SignUpWizardRoutes) => `/sign-up-wizard/${page}`,
  positiondId: (id: string) => `/positions/${id}`,
};
