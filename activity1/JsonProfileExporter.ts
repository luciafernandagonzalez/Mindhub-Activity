import { IProfileExporter, UserProfile } from "./UserProfile";

export class JsonProfileExporter implements IProfileExporter {
  export(profile: UserProfile): void {
    const json = JSON.stringify({
      username: profile.username,
      email: profile.email,
    });
    console.log("Exporting to JSON:", json);
  }
}
