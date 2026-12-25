/** Prefixes site-relative paths with the configured base (GitHub Pages project path). */
export function url(path: string): string {
  if (/^(https?:|mailto:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (path.startsWith('/') ? path : '/' + path);
}

export const EMAIL = 'anna.shevchenko.ux@gmail.com';
export const CV_URL = 'https://docs.google.com/document/d/1Qetxt09-HREFe4blf9IHgdwA_--hKUO_WwdJIwHgcdM/edit?usp=sharing';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/shevchenko-anna-/';
export const GITHUB_URL = 'https://github.com/xshevc02';
