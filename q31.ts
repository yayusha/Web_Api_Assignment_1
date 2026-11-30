abstract class Account {
  abstract calculateInterest(): number;
}

class SavingsAccount extends Account {
  constructor(private balance: number, private rate: number) {
    super();
  }

  calculateInterest(): number {
    return (this.balance * this.rate) / 100;
  }
}

class FixedDepositAccount extends Account {
  constructor(
    private principal: number,
    private rate: number,
    private years: number
  ) {
    super();
  }

  calculateInterest(): number {
    return (this.principal * this.rate * this.years) / 100;
  }
}

console.log(new SavingsAccount(10000, 4).calculateInterest());
console.log(new FixedDepositAccount(50000, 8, 3).calculateInterest());