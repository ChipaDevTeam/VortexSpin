export class Stats {
  constructor() {
    this.totalBets = 0;
    this.wins = 0;
    this.losses = 0;
    this.totalWagered = 0;
    this.totalPayout = 0;
    this.currentWinStreak = 0;
    this.currentLossStreak = 0;
    this.bestWinStreak = 0;
    this.worstLossStreak = 0;
    this.startTime = Date.now();
  }

  recordWin(amount, payout) {
    this.totalBets++;
    this.wins++;
    this.totalWagered += amount;
    this.totalPayout += payout;
    this.currentWinStreak++;
    this.currentLossStreak = 0;
    if (this.currentWinStreak > this.bestWinStreak) {
      this.bestWinStreak = this.currentWinStreak;
    }
  }

  recordLoss(amount) {
    this.totalBets++;
    this.losses++;
    this.totalWagered += amount;
    this.currentLossStreak++;
    this.currentWinStreak = 0;
    if (this.currentLossStreak > this.worstLossStreak) {
      this.worstLossStreak = this.currentLossStreak;
    }
  }

  get winRate() {
    if (this.totalBets === 0) return '0.00';
    return ((this.wins / this.totalBets) * 100).toFixed(2);
  }

  get profit() {
    return this.totalPayout - this.totalWagered;
  }

  get runtime() {
    const elapsed = Date.now() - this.startTime;
    const seconds = Math.floor(elapsed / 1000) % 60;
    const minutes = Math.floor(elapsed / 60000) % 60;
    const hours = Math.floor(elapsed / 3600000);
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  toJSON() {
    return {
      totalBets: this.totalBets,
      wins: this.wins,
      losses: this.losses,
      winRate: this.winRate,
      totalWagered: this.totalWagered,
      totalPayout: this.totalPayout,
      profit: this.profit,
      bestWinStreak: this.bestWinStreak,
      worstLossStreak: this.worstLossStreak,
      runtime: this.runtime,
    };
  }
}
