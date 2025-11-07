// IProfileExporter.ts
export interface IProfileExporter {
  export(profile: UserProfile): void;
}

export class UserProfile {
  private _username: string;
  private _email: string;
  private _password: string;

  constructor(username: string, email: string, password: string) {
    this._username = username;
    this._email = email;
    this._password = password;
  }

  get username(): string {
    return this._username;
  }
  set username(value: string) {
    this._username = value;
  }

  get email(): string {
    return this._email;
  }
  set email(value: string) {
    if (!value.includes("@")) {
      throw new Error("Invalid email address: must containt '@'");
    }
    this._email = value;
  }

  get password(): string {
    return "********";
  }
  set password(value: string) {
    if (value.length < 8) {
      throw new Error("Password must be at least 8 characters long");
    }
    this._password = value;
  }

  displayProfile(): void {
    console.log(`Username: ${this.username}`);
    console.log(`Email: ${this.email}`);
  }
}
