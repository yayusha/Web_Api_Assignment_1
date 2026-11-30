class Device {
  public turnOn(): void {
    console.log("Device is turned on.");
  }
}

class Laptop extends Device {}
class Mobile extends Device {}

new Laptop().turnOn();
new Mobile().turnOn();