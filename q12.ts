class Employee {
  public name: string;
  public salary: number;

  constructor(name: string, salary: number) {
    this.name = name;
    this.salary = salary;
  }
}

class Manager extends Employee {
  public department: string;

  constructor(name: string, salary: number, department: string) {
    super(name, salary);
    this.department = department;
  }
}

const mgr = new Manager("Hari", 90000, "Sales");
console.log(mgr.name, mgr.salary, mgr.department);