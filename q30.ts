abstract class Appliance {
  abstract operate(): void;

  turnOff(): void {
    console.log("The appliance is turned off.");
  }
}

class Fan extends Appliance {
  operate(): void {
    console.log("The fan is spinning.");
  }
}

class WashingMachine extends Appliance {
  operate(): void {
    console.log("The washing machine is washing clothes.");
  }
}

const fan = new Fan();
fan.operate();
fan.turnOff();

const wm = new WashingMachine();
wm.operate();
wm.turnOff();