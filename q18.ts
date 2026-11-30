class Shape {
  public calculateArea(): number {
    return 0;
  }
}

class Circle extends Shape {
  constructor(private radius: number) {
    super();
  }

  public calculateArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle extends Shape {
  constructor(private length: number, private width: number) {
    super();
  }

  public calculateArea(): number {
    return this.length * this.width;
  }
}

console.log(new Circle(7).calculateArea().toFixed(2));
console.log(new Rectangle(10, 5).calculateArea());