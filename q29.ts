abstract class Payment {
  abstract processPayment(amount: number): void;
}

class CashPayment extends Payment {
  processPayment(amount: number): void {
    console.log(`Received ${amount} in cash.`);
  }
}

class CardPayment extends Payment {
  processPayment(amount: number): void {
    console.log(`Charged ${amount} to the card.`);
  }
}

new CashPayment().processPayment(1500);
new CardPayment().processPayment(2500);