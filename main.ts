import { mkdirSync, writeFileSync } from "node:fs";

// The fridge keeps the receipts: Sunday's meal-plan shop, Wednesday's takeout.
// One line, written exactly as judged — no trailing newline near the cap.

const sundayShop = "You buy kale, Greek yogurt, and $14 salmon every Sunday like a person with a 5-day meal plan,";
const wednesdayTruth = " then by Wednesday I'm hiding 3 takeout boxes behind the untouched kale while you tell your sister you're eating clean";
const verdict = " — I'm not storage, I'm your alibi with a lightbulb.";

const complaint = sundayShop + wednesdayTruth + verdict;

// Harness contract: the judged text lives at /output/entry.txt.
// Create the folder first so a bare local run behaves the same way.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", complaint, "utf8");
console.log(complaint);
