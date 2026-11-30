class Account {
  public accountHolder: string;

  constructor(accountHolder: string) {
    this.accountHolder = accountHolder;
  }
}

class SavingsAccount extends Account {
  public interestRate: number;

  constructor(accountHolder: string, interestRate: number) {
    super(accountHolder);
    this.interestRate = interestRate;
  }
}

class CurrentAccount extends Account {
  public overdraftLimit: number;

  constructor(accountHolder: string, overdraftLimit: number) {
    super(accountHolder);
    this.overdraftLimit = overdraftLimit;
  }
}

const sa = new SavingsAccount("Maya", 5);
const ca = new CurrentAccount("Binod", 20000);
console.log(sa.accountHolder, sa.interestRate);
console.log(ca.accountHolder, ca.overdraftLimit);