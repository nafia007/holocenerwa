
// Application constants for production

export const APP_CONFIG = {
  name: 'HoloceneRWA',
  description: 'Transform your real-world assets into digital tokens, unlock liquidity, and access global markets.',
  version: '1.0.0',
  environment: process.env.NODE_ENV || 'development',
  api: {
    timeout: 30000,
    retries: 3,
  },
  pagination: {
    defaultPageSize: 20,
    maxPageSize: 100,
  },
  features: {
    enableAnalytics: process.env.NODE_ENV === 'production',
    enableErrorReporting: process.env.NODE_ENV === 'production',
    enablePerformanceMonitoring: process.env.NODE_ENV === 'production',
  },
} as const;

export const ROUTES = {
  HOME: '/',
  AUTH: '/auth',
  MARKETPLACE: '/marketplace',
  TOKENIZE: '/tokenize',
  PROFILE: '/profile',
  WALLET: '/wallet',
  LEARN: '/learn',
  EXPLORE: '/explore',
} as const;

export const ASSET_TYPES = {
  REAL_ESTATE: 'Real Estate',
  ART: 'Art',
  COMMODITIES: 'Commodities',
  FILM_IP: 'Film IP',
} as const;

export const RISK_LEVELS = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
} as const;

export const INVESTMENT_LIMITS = {
  MIN_INVESTMENT: 1000,
  MAX_INVESTMENT: 1000000,
} as const;
