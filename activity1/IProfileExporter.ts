import { UserProfile } from "./UserProfile";

export interface IProfileExporter {
  export(profile: UserProfile): void;
}
