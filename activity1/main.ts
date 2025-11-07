import { JsonProfileExporter } from "./JsonProfileExporter";
import { UserProfile } from "./UserProfile";
import { XmlProfileExporter } from "./XmlProfileExporter";

const user = new UserProfile("john_doe", "john@example.com", "securePass123");
user.displayProfile();

const jsonExporter = new JsonProfileExporter();
const xmlExporter = new XmlProfileExporter();

jsonExporter.export(user);
xmlExporter.export(user);
