import { Notification } from "./Notification";

export class PushNotification extends Notification {
  send(): void {
    console.log(
      `Sending push notification to ${this.recipient}: ${this.message}`
    );
  }
}
