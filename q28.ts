abstract class Employee {
  abstract calculateSalary(): number;
}

class FullTimeEmployee extends Employee {
  constructor(private monthlySalary: number) {
    super();
  }

  calculateSalary(): number {
    return this.monthlySalary;
  }
}

class PartTimeEmployee extends Employee {
  constructor(private hoursWorked: number, private hourlyRate: number) {
    super();
  }

  calculateSalary(): number {
    return this.hoursWorked * this.hourlyRate;
  }
}

console.log(new FullTimeEmployee(60000).calculateSalary());
console.log(new PartTimeEmployee(80, 300).calculateSalary());