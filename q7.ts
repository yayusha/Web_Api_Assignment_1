class Product {
  private stock: number;

  constructor(stock: number = 0) {
    this.stock = stock;
  }

  public addStock(quantity: number): void {
    if (quantity > 0) this.stock += quantity;
  }

  public sellProduct(quantity: number): void {
    if (quantity > this.stock) {
      console.log("Not enough stock.");
    } else {
      this.stock -= quantity;
    }
  }

  public getStock(): number {
    return this.stock;
  }
}

const item = new Product(10);
item.addStock(5);
item.sellProduct(8);
item.sellProduct(20);
console.log(item.getStock());