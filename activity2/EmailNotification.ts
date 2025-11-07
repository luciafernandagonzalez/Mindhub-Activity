import { Notification } from "./Notification";

export class EmailNotification extends Notification {
  send(): void {
    console.log(`Sending email to ${this.recipient}: ${this.message}`);
  }
}
