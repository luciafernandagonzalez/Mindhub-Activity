export class WalkingMovement implements IMovementBehavior {
  move(): void {
    console.log("Walking forward.");
  }
}
import { IMovementBehavior } from "./IMovementBehavior";
