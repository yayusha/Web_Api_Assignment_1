interface User {
  username: string;
  email: string;
  displayDetails(): void;
}

class Admin implements User {
  username: string;
  email: string;
  role: string;

  constructor(username: string, email: string, role: string) {
    this.username = username;
    this.email = email;
    this.role = role;
  }

  displayDetails(): void {
    console.log(`Username: ${this.username}, Email: ${this.email}, Role: ${this.role}`);
  }
}

new Admin("admin01", "admin@example.com", "Super Admin").displayDetails();