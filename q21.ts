class Payment {
  public pay(): void {
    console.log("Processing a payment.");
  }
}

class CashPayment extends Payment {
  public pay(): void {
    console.log("Paid using cash.");
  }
}

class CardPayment extends Payment {
  public pay(): void {
    console.log("Paid using card.");
  }
}

class OnlinePayment extends Payment {
  public pay(): void {
    console.log("Paid using online payment.");
  }
}

new CashPayment().pay();
new CardPayment().pay();
new OnlinePayment().pay();