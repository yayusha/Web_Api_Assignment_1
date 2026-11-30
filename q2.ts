class BankAccount {
  private balance: number;

  constructor(initialBalance: number = 0) {
    this.balance = initialBalance;
  }

  public deposit(amount: number): void {
    if (amount > 0) this.balance += amount;
  }

  public withdraw(amount: number): void {
    if (amount > 0 && amount <= this.balance) {
      this.balance -= amount;
    } else {
      console.log("Invalid or insufficient amount.");
    }
  }

  public displayBalance(): void {
    console.log(`Final balance: ${this.balance}`);
  }
}

const account = new BankAccount(1000);
account.deposit(500);
account.withdraw(300);
account.displayBalance();