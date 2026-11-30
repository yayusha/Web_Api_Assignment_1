class Printer {
  public print(): void {
    console.log("Printing a document.");
  }
}

class ColorPrinter extends Printer {
  public print(): void {
    console.log("Printing in full color.");
  }
}

class BlackAndWhitePrinter extends Printer {
  public print(): void {
    console.log("Printing in black and white.");
  }
}

new ColorPrinter().print();
new BlackAndWhitePrinter().print();