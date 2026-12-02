export const getBaseUrl = () => {
  return import.meta.env.PUBLIC_SITE_URL || 'http://localhost:4321';
};
