class Vehicle {
  public brand: string;
  public speed: number;

  constructor(brand: string, speed: number) {
    this.brand = brand;
    this.speed = speed;
  }
}

class Car extends Vehicle {
  public numberOfDoors: number;

  constructor(brand: string, speed: number, numberOfDoors: number) {
    super(brand, speed);
    this.numberOfDoors = numberOfDoors;
  }
}

const car = new Car("Toyota", 180, 4);
console.log(car.brand, car.speed, car.numberOfDoors);