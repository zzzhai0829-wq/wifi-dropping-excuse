import { mkdirSync, writeFileSync } from "node:fs";

// Draft 1 explained the blink code ("once for 'help', twice for the
// microwave...") and ended flatly on "kept hitting refresh". Revision:
// "blinked for help" implies the code in three words, the microwave
// "answering" keeps the channel-interference joke, and CPR on the
// refresh button gives the human's useless panic a visual twist.
const message =
  "I didn't drop; I blinked for help, the neighbour's microwave answered, and you performed CPR on the refresh button.";

const characters = [...message].length;
if (characters > 200) {
  throw new Error(`message is ${characters} characters, over the 200 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message + "\n", "utf8");
console.log(message);
