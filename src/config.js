import dotenv from 'dotenv';

dotenv.config();

function requireEnv(key) {
  const value = process.env[key];
  if (!value) {
    console.error(`[VortexSpin] Missing required env variable: ${key}`);
    console.error(`[VortexSpin] Copy .env.example to .env and fill in your values.`);
    process.exit(1);
  }
  return value;
}

const config = {
  // Auth
  accessToken: requireEnv('STAKE_ACCESS_TOKEN'),
  lockdownToken: process.env.STAKE_LOCKDOWN_TOKEN || '',
  cookie: requireEnv('STAKE_COOKIE'),

  // Betting
  currency: process.env.BET_CURRENCY || 'usdc',
  baseAmount: parseFloat(process.env.BET_BASE_AMOUNT) || 0.001,
  maxAmount: parseFloat(process.env.BET_MAX_AMOUNT) || 4,
  color: process.env.BET_COLOR || 'colorRed',

  // Timing
  betDelay: parseInt(process.env.BET_DELAY_MS, 10) || 1000,
  winDelay: parseInt(process.env.WIN_DELAY_MS, 10) || 1000,

  // Strategy
  lossMultiplier: parseFloat(process.env.LOSS_MULTIPLIER) || 2,

  // API
  apiUrl: 'https://stake.com/_api/graphql',
  identifier: 'HAF9RD0Na1GquQRihNX5G',
};

export default config;
