import { EmailNotification } from "./EmailNotification";
import { NotificationService } from "./NotificationService";
import { PushNotification } from "./PushNotification";
import { SmsNotification } from "./SmsNotification";

const notifications = [
  new EmailNotification("user1@example.com", "Welcome to our service!"),
  new SmsNotification("+1234567890", "Your verification code is 1234"),
  new PushNotification("user2", "You have a new message!"),
];

const service = new NotificationService();
service.sendBatch(notifications);
