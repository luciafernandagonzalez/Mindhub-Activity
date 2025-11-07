import { Character } from "./Character";
import { SwordAttack } from "./behaviors/SwordAttack";
import { FlyingMovement } from "./behaviors/FlyingMovement";
import { MagicAttack } from "./behaviors/MagicAttack";
import { WalkingMovement } from "./behaviors/WalkingMovement";

const flyingWarrior = new Character(new SwordAttack(), new FlyingMovement());
const mage = new Character(new MagicAttack(), new WalkingMovement());

console.log("Flying Warrior:");
flyingWarrior.performAttack();
flyingWarrior.performMove();

console.log("\nMage:");
mage.performAttack();
mage.performMove();
