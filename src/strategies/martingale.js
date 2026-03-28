import config from '../config.js';
import { placeBet } from '../api/stake.js';
import logger from '../utils/logger.js';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Runs the Martingale strategy loop.
 * Doubles the bet on loss, resets to base on win or max limit.
 *
 * @param {import('../utils/stats.js').Stats} stats
 * @param {AbortSignal} signal
 */
export async function runMartingale(stats, signal) {
  let amount = config.baseAmount;

  logger.info(`Strategy: Martingale (x${config.lossMultiplier} on loss)`);
  logger.info(`Base bet: ${config.baseAmount} ${config.currency.toUpperCase()}`);
  logger.info(`Max bet:  ${config.maxAmount} ${config.currency.toUpperCase()}`);
  logger.info(`Color:    ${config.color}`);
  logger.separator();

  while (!signal.aborted) {
    amount = config.baseAmount;

    // Place initial bet
    logger.bet(amount, config.color);
    let result;
    try {
      result = await placeBet(amount, config.color);
    } catch (err) {
      logger.error(`Bet failed: ${err.message}`);
      await sleep(config.betDelay * 3);
      continue;
    }

    if (result.payout > 0) {
      stats.recordWin(amount, result.payout);
      logger.win(result.payout, result.result);
    } else {
      stats.recordLoss(amount);
      logger.loss(result.result);

      // Martingale: keep doubling until win or max limit
      while (result.payout === 0 && !signal.aborted) {
        amount *= config.lossMultiplier;

        if (amount >= config.maxAmount) {
          logger.warn(`Hit max bet limit (${config.maxAmount}). Resetting to base.`);
          amount = config.baseAmount;
        }

        await sleep(config.betDelay);

        logger.bet(amount, config.color);
        try {
          result = await placeBet(amount, config.color);
        } catch (err) {
          logger.error(`Bet failed: ${err.message}`);
          await sleep(config.betDelay * 3);
          continue;
        }

        if (result.payout > 0) {
          stats.recordWin(amount, result.payout);
          logger.win(result.payout, result.result);
        } else {
          stats.recordLoss(amount);
          logger.loss(result.result);
        }
      }
    }

    // Log streaks
    if (stats.currentWinStreak >= 3) {
      logger.streak('win', stats.currentWinStreak);
    }
    if (stats.currentLossStreak >= 3) {
      logger.streak('loss', stats.currentLossStreak);
    }

    logger.separator();
    await sleep(config.winDelay);
  }
}
