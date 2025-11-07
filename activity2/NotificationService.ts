import { Notification } from "./Notification";

export class NotificationService {
  sendBatch(notifications: Notification[]): void {
    for (const notification of notifications) {
      notification.send();
    }
  }
}
