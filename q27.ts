abstract class Vehicle {
  abstract start(): void;

  stop(): void {
    console.log("The vehicle has stopped.");
  }
}

class Car extends Vehicle {
  start(): void {
    console.log("The car engine starts.");
  }
}

const car = new Car();
car.start();
car.stop();