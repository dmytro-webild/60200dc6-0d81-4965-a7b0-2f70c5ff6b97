export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/terms', label: 'Terms', pageFile: 'TermsPage' },
  { path: '/privacy', label: 'Privacy', pageFile: 'PrivacyPage' },
  { path: '/refunds', label: 'Refunds', pageFile: 'RefundsPage' },
  { path: '/disclaimer', label: 'Disclaimer', pageFile: 'DisclaimerPage' },
];
