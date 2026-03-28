import logger from './utils/logger.js';
import { Stats } from './utils/stats.js';
import { runMartingale } from './strategies/martingale.js';

// ── Bootstrap ────────────────────────────────────
logger.banner();

const stats = new Stats();
const controller = new AbortController();

// ── Graceful Shutdown ────────────────────────────
function shutdown() {
  logger.warn('Shutting down gracefully...');
  controller.abort();
  logger.stats(stats.toJSON());
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

// ── Run ──────────────────────────────────────────
logger.info('VortexSpin is starting up...');
logger.separator();

try {
  await runMartingale(stats, controller.signal);
} catch (err) {
  if (err.name !== 'AbortError') {
    logger.error(`Fatal error: ${err.message}`);
    logger.stats(stats.toJSON());
    process.exit(1);
  }
}
