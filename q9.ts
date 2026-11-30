class Animal {
  public name: string;

  constructor(name: string) {
    this.name = name;
  }

  public eat(): void {
    console.log(`${this.name} is eating.`);
  }
}

class Dog extends Animal {
  public bark(): void {
    console.log(`${this.name} says Woof!`);
  }
}

const dog = new Dog("Bruno");
dog.eat();
dog.bark();