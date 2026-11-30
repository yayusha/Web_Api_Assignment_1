class Person {
  private age: number = 0;

  public setAge(age: number): void {
    if (age >= 1 && age <= 100) {
      this.age = age;
    } else {
      console.log("Age must be between 1 and 100.");
    }
  }

  public getAge(): number {
    return this.age;
  }
}

const p = new Person();
p.setAge(25);
p.setAge(150);
console.log(p.getAge());