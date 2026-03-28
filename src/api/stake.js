import config from '../config.js';
import logger from '../utils/logger.js';

const ROULETTE_QUERY = `
  mutation RouletteBet($currency: CurrencyEnum!, $colors: [RouletteBetColorsInput!], $identifier: String!) {
    rouletteBet(currency: $currency, colors: $colors, identifier: $identifier) {
      ...CasinoBet
      state {
        ...RouletteStateFragment
      }
    }
  }
  fragment CasinoBet on CasinoBet {
    id
    active
    payoutMultiplier
    amountMultiplier
    amount
    payout
    updatedAt
    currency
    game
    user {
      id
      name
    }
  }
  fragment RouletteStateFragment on CasinoGameRoulette {
    result
    colors { value }
    numbers { value }
    parities { value }
    ranges { value }
    rows { value }
  }
`;

const headers = {
  'accept': '*/*',
  'content-type': 'application/json',
  'x-access-token': config.accessToken,
  'x-lockdown-token': config.lockdownToken,
  'cookie': config.cookie,
  'referer': 'https://stake.com/casino/games/roulette',
  'referrer-policy': 'strict-origin-when-cross-origin',
};

/**
 * Places a roulette bet on the Stake API.
 * @param {number} amount - The bet amount.
 * @param {string} color - The color to bet on.
 * @returns {{ payout: number, result: number|null, state: object|null }}
 */
export async function placeBet(amount, color = config.color) {
  const body = JSON.stringify({
    query: ROULETTE_QUERY,
    variables: {
      currency: config.currency,
      identifier: config.identifier,
      colors: [{ value: color, amount }],
    },
  });

  const response = await fetch(config.apiUrl, {
    method: 'POST',
    headers,
    body,
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  const data = await response.json();

  if (data.errors?.length > 0) {
    const msg = data.errors.map(e => e.message).join(', ');
    throw new Error(`GraphQL Error: ${msg}`);
  }

  const bet = data.data.rouletteBet;
  return {
    payout: bet.payout,
    result: bet.state?.result ?? null,
    multiplier: bet.payoutMultiplier,
    betId: bet.id,
    state: bet.state,
  };
}
