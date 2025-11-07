export class FlyingMovement implements IMovementBehavior {
  move(): void {
    console.log("Flying through the air.");
  }
}
import { IMovementBehavior } from "./IMovementBehavior";
