export const routes = {
  home: '/',
  page: '/mypage',
  login: '/login',
  signUp: '/sign-up',
  chat: '/messages/topics',
  positions: '/positions',
  positiondId: (id: string) => `/positions/${id}`,
};
