class Mobile {
  private price: number;

  constructor(price: number) {
    this.price = price;
  }

  public setPrice(price: number): void {
    this.price = price;
  }

  public getPrice(): number {
    return this.price;
  }
}

const phone = new Mobile(50000);
phone.setPrice(45000);
console.log(phone.getPrice());