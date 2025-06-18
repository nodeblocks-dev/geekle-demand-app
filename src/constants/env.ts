export const serviceEndpoints = {
  user: import.meta.env.VITE_USER_SERVICE || 'https://user-demand-service-u4q6fb7vaq-an.a.run.app',
  auth: import.meta.env.VITE_AUTH_SERVICE || 'https://auth-demand-service-u4q6fb7vaq-an.a.run.app',
  organization: import.meta.env.VITE_ORGANIZATION_SERVICE || 'https://organization-service-u4q6fb7vaq-an.a.run.app',
  catalog: import.meta.env.VITE_CATALOG_SERVICE || 'https://catalog-service-u4q6fb7vaq-an.a.run.app',
  chat: import.meta.env.VITE_CHAT_SERVICE || 'https://chat-service-u4q6fb7vaq-an.a.run.app',
  order: import.meta.env.VITE_ORDER_SERVICE || 'https://order-service-u4q6fb7vaq-an.a.run.app',
};

export const siteEndpoints = {
  privacyPolicy: import.meta.env.VITE_PRIVACY_POLICY_SERVICE || '#',
  termsOfUse: import.meta.env.VITE_TERMS_OF_USE_SERVICE || 'https://geekle-supply-app-u4q6fb7vaq-an.a.run.app',
};
