interface Shape {
  calculateArea(): number;
}

class Rectangle implements Shape {
  constructor(private length: number, private width: number) {}

  calculateArea(): number {
    return this.length * this.width;
  }
}

console.log(new Rectangle(8, 4).calculateArea());