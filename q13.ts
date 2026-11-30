class Shape {
  public display(): void {
    console.log("This is a shape.");
  }
}

class Circle extends Shape {}
class Square extends Shape {}

new Circle().display();
new Square().display();