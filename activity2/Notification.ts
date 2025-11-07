export abstract class Notification {
  constructor(protected recipient: string, protected message: string) {}

  abstract send(): void;
}
