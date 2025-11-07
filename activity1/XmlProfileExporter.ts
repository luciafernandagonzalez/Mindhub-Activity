import { IProfileExporter, UserProfile } from "./UserProfile";

export class XmlProfileExporter implements IProfileExporter {
  export(profile: UserProfile): void {
    const xml = `<user><username>${profile.username}</username><email>${profile.email}</email></user>`;
    console.log("Exporting to XML:", xml);
  }
}
