export class MoneyManager {
  private startBalance: number;
  private currentBalance: number;
  private newBalances: number[];

  constructor(startBalance: number = 0) {
    this.startBalance = startBalance;
    this.currentBalance = startBalance;
    this.newBalances = [100, 312, 918, 2180, 4520, 18520, 38640, 50000];
  }

  /**
   * Get the starting balance
   */
  public getStartBalance(): number {
    return this.startBalance;
  }

  /**
   * Get the current balance
   */
  public getCurrentBalance(): number {
    return this.currentBalance;
  }

  /**
   * Set the current balance
   */
  public setCurrentBalance(balance: number): void {
    this.currentBalance = balance;
  }

  /**
   * Get the new balance for a specific road point index (0-6)
   */
  public getNewBalance(roadPointIndex: number): number {
    if (roadPointIndex >= 0 && roadPointIndex < this.newBalances.length) {
      return this.newBalances[roadPointIndex];
    }
    return this.currentBalance;
  }
}

