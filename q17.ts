class Animal {
  public makeSound(): void {
    console.log("Some generic animal sound");
  }
}

class Dog extends Animal {
  public makeSound(): void {
    console.log("Woof!");
  }
}

class Cat extends Animal {
  public makeSound(): void {
    console.log("Meow!");
  }
}

new Dog().makeSound();
new Cat().makeSound();