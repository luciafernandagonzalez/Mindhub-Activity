export class SwordAttack implements IAttackBehavior {
  attack(): void {
    console.log("Attacking with a sword!");
  }
}
import { IAttackBehavior } from "./IAttackBehavior";
