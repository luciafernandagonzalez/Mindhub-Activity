import { Notification } from "./Notification";

export class SmsNotification extends Notification {
  send(): void {
    console.log(`Sending SMS to ${this.recipient}: ${this.message}`);
  }
}
