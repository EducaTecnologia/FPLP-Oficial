/** URL pública do portal (links de e-mail do Auth). */
export const PUBLIC_APP_URL = (
  (import.meta.env.VITE_SITE_URL as string | undefined) ||
  'https://fplp-pa.vercel.app'
).replace(/\/$/, '');

export const authRedirects = {
  athleteLogin: `${PUBLIC_APP_URL}/login`,
  adminLogin: `${PUBLIC_APP_URL}/admin/login`,
  resetAthlete: `${PUBLIC_APP_URL}/redefinir-senha?portal=athlete`,
  resetAdmin: `${PUBLIC_APP_URL}/redefinir-senha?portal=admin`,
  signupConfirm: `${PUBLIC_APP_URL}/login`,
};
