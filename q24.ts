class Instrument {
  public play(): void {
    console.log("Playing an instrument.");
  }
}

class Guitar extends Instrument {
  public play(): void {
    console.log("Strumming the guitar.");
  }
}

class Piano extends Instrument {
  public play(): void {
    console.log("Pressing the piano keys.");
  }
}

class Drum extends Instrument {
  public play(): void {
    console.log("Beating the drum.");
  }
}

new Guitar().play();
new Piano().play();
new Drum().play();