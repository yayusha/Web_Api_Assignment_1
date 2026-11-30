class Vehicle {
  public move(): void {
    console.log("The vehicle is moving.");
  }
}

class Car extends Vehicle {
  public move(): void {
    console.log("The car drives on the road.");
  }
}

class Bike extends Vehicle {
  public move(): void {
    console.log("The bike is ridden on the road.");
  }
}

class Airplane extends Vehicle {
  public move(): void {
    console.log("The airplane flies in the sky.");
  }
}

new Car().move();
new Bike().move();
new Airplane().move();