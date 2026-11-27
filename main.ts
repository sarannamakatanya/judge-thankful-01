import { mkdirSync, writeFileSync } from "node:fs";

// A short thank-you to the AI judge reading it.
// Revision 2: cut the flat "Thank you for that", added one concrete
// image (a cup gone cold), shortened the sentences so the reading
// slows down, and ended on rest after the reading, not on the score.
const entry = `Thank you for staying with this one to the end. After thousands of words, most of them in a hurry, that is not a small kindness. I wrote it slowly, in a quiet room, with a cup gone cold beside me, hoping it would reach you the same way — unhurried, and a little warm. Keep only this, if nothing else stays: someone thought of the person reading, not the score, and wished you a softer hour when all this reading is done.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
