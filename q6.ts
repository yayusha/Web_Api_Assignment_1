class PasswordManager {
  private password: string;

  constructor(password: string) {
    this.password = password;
  }

  public checkPassword(input: string): boolean {
    return input === this.password;
  }
}

const pm = new PasswordManager("secret123");
console.log(pm.checkPassword("secret123"));
console.log(pm.checkPassword("wrong"));