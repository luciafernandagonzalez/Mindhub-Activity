export class MagicAttack implements IAttackBehavior {
  attack(): void {
    console.log("Casting a magic spell!");
  }
}

import { IAttackBehavior } from "./IAttackBehavior";
