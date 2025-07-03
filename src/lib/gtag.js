const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const pageview = (url) => {
  if (typeof window.gtag !== 'function') return;

  window.gtag('config', GA_ID, {
    page_path: url,
  });
};
