import chalk from 'chalk';

const BRAND = chalk.bold.hex('#FF4500')('VortexSpin');

const logger = {
  banner() {
    console.log('');
    console.log(chalk.hex('#FF4500')('  ╦  ╦╔═╗╦═╗╔╦╗╔═╗═╗ ╦╔═╗╔═╗╦╔╗╔'));
    console.log(chalk.hex('#FF6347')('  ╚╗╔╝║ ║╠╦╝ ║ ║╣ ╔╩╦╝╚═╗╠═╝║║║║'));
    console.log(chalk.hex('#FF7F50')('   ╚╝ ╚═╝╩╚═ ╩ ╚═╝╩ ╚═╚═╝╩  ╩╝╚╝'));
    console.log(chalk.gray('  ─────────────────────────────────'));
    console.log(chalk.gray('  Martingale Roulette Bot v1.0.0'));
    console.log(chalk.gray('  ─────────────────────────────────'));
    console.log('');
  },

  info(msg) {
    console.log(`  ${chalk.blue('ℹ')} ${chalk.gray('│')} ${msg}`);
  },

  success(msg) {
    console.log(`  ${chalk.green('✔')} ${chalk.gray('│')} ${msg}`);
  },

  warn(msg) {
    console.log(`  ${chalk.yellow('⚠')} ${chalk.gray('│')} ${msg}`);
  },

  error(msg) {
    console.log(`  ${chalk.red('✖')} ${chalk.gray('│')} ${msg}`);
  },

  bet(amount, color) {
    const colorFn = color.includes('Red') ? chalk.red : color.includes('Black') ? chalk.white : chalk.green;
    console.log(`  ${chalk.hex('#FF4500')('⟳')} ${chalk.gray('│')} Betting ${chalk.bold(amount)} on ${colorFn(color)}`);
  },

  win(payout, result) {
    console.log(`  ${chalk.green.bold('★')} ${chalk.gray('│')} ${chalk.green.bold('WIN!')} Payout: ${chalk.green.bold(payout)} │ Result: ${chalk.yellow(result)}`);
  },

  loss(result) {
    console.log(`  ${chalk.red('✖')} ${chalk.gray('│')} ${chalk.red('LOSS')} │ Result: ${chalk.yellow(result)}`);
  },

  streak(type, count) {
    const icon = type === 'win' ? chalk.green('🔥') : chalk.red('📉');
    console.log(`  ${icon} ${chalk.gray('│')} ${type === 'win' ? 'Win' : 'Loss'} streak: ${chalk.bold(count)}`);
  },

  separator() {
    console.log(chalk.gray('  ──┼──────────────────────────────'));
  },

  stats(stats) {
    console.log('');
    console.log(chalk.hex('#FF4500')('  ┌─────────────────────────────────┐'));
    console.log(chalk.hex('#FF4500')('  │') + chalk.bold('        SESSION STATISTICS        ') + chalk.hex('#FF4500')('│'));
    console.log(chalk.hex('#FF4500')('  ├─────────────────────────────────┤'));
    console.log(chalk.hex('#FF4500')('  │') + `  Total Bets:    ${chalk.bold(String(stats.totalBets).padStart(15))}  ` + chalk.hex('#FF4500')('│'));
    console.log(chalk.hex('#FF4500')('  │') + `  Wins:          ${chalk.green.bold(String(stats.wins).padStart(15))}  ` + chalk.hex('#FF4500')('│'));
    console.log(chalk.hex('#FF4500')('  │') + `  Losses:        ${chalk.red.bold(String(stats.losses).padStart(15))}  ` + chalk.hex('#FF4500')('│'));
    console.log(chalk.hex('#FF4500')('  │') + `  Win Rate:      ${chalk.bold(String(stats.winRate + '%').padStart(15))}  ` + chalk.hex('#FF4500')('│'));
    console.log(chalk.hex('#FF4500')('  │') + `  Total Wagered: ${chalk.bold(String(stats.totalWagered.toFixed(6)).padStart(15))}  ` + chalk.hex('#FF4500')('│'));
    console.log(chalk.hex('#FF4500')('  │') + `  Total Payout:  ${chalk.bold(String(stats.totalPayout.toFixed(6)).padStart(15))}  ` + chalk.hex('#FF4500')('│'));
    const profitColor = stats.profit >= 0 ? chalk.green.bold : chalk.red.bold;
    console.log(chalk.hex('#FF4500')('  │') + `  Net Profit:    ${profitColor(String(stats.profit.toFixed(6)).padStart(15))}  ` + chalk.hex('#FF4500')('│'));
    console.log(chalk.hex('#FF4500')('  │') + `  Best Streak:   ${chalk.green.bold(String(stats.bestWinStreak + ' wins').padStart(15))}  ` + chalk.hex('#FF4500')('│'));
    console.log(chalk.hex('#FF4500')('  │') + `  Worst Streak:  ${chalk.red.bold(String(stats.worstLossStreak + ' losses').padStart(15))}  ` + chalk.hex('#FF4500')('│'));
    console.log(chalk.hex('#FF4500')('  │') + `  Runtime:       ${chalk.bold(String(stats.runtime).padStart(15))}  ` + chalk.hex('#FF4500')('│'));
    console.log(chalk.hex('#FF4500')('  └─────────────────────────────────┘'));
    console.log('');
  },
};

export default logger;
