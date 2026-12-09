// One Razor-Sharp Contrarian Call — make.fun entry.
// Consensus says agents will trade crypto for us in 2027. The sharper bet:
// the money goes to whoever sells the leashes, not to the agents holding wallets.
import { mkdirSync, writeFileSync } from "node:fs";

const call =
  "In 2027 the winning crypto trade is not agents trading for you: over 70% of agent wallets end net-negative, while the boring firms selling them spending limits and kill switches print the profit.";

if (call.length < 1 || call.length > 200) {
  throw new Error(`expected 1-200 characters, got ${call.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", call + "\n", "utf8");
console.log(call);
