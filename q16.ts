class Food {
  public name: string;
  public price: number;

  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
}

class Pizza extends Food {
  public size: string;

  constructor(name: string, price: number, size: string) {
    super(name, price);
    this.size = size;
  }
}

const pizza = new Pizza("Margherita", 800, "Large");
console.log(pizza.name, pizza.price, pizza.size);