interface Device {
  brand: string;
  model: string;
  turnOn(): void;
}

class Laptop implements Device {
  constructor(public brand: string, public model: string) {}

  turnOn(): void {
    console.log(`${this.brand} ${this.model} laptop is booting up.`);
  }
}

class Mobile implements Device {
  constructor(public brand: string, public model: string) {}

  turnOn(): void {
    console.log(`${this.brand} ${this.model} phone is powering on.`);
  }
}

new Laptop("Dell", "XPS 13").turnOn();
new Mobile("Samsung", "S23").turnOn();