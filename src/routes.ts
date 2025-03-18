export type SignUpWizardRoutes = 'base-info' | 'experience' | 'skills' | 'salary';

export const routes = {
  home: '/',
  page: '/mypage',
  login: '/login',
  resetPasswordRequest: '/reset-password-request',
  signUp: '/sign-up',
  chat: '/messages/topics',
  positions: '/positions',
  signUpWizard: (page: SignUpWizardRoutes) => `/sign-up-wizard/${page}`,
  positiondId: (id: string) => `/positions/${id}`,
};
