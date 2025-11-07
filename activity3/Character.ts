export class Character {
  constructor(
    private attackBehavior: IAttackBehavior,
    private movementBehavior: IMovementBehavior
  ) {}

  performAttack(): void {
    this.attackBehavior.attack();
  }
  performMove(): void {
    this.movementBehavior.move();
  }
}
import { IAttackBehavior } from "./behaviors/IAttackBehavior";
import { IMovementBehavior } from "./behaviors/IMovementBehavior";
