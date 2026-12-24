// One Sentence: The Text Message You Wish You Had Sent
// =====================================================
// The entry is a single sentence, at most 160 characters: the text its
// maker wishes they had sent and never did. No explanation, no second
// sentence. It has to read like a real unsent text, land on one concrete
// human moment, and make a stranger think "I could have written that."
//
// Method
// ------
// 1. Draft 30 candidates across six families (five each), all in plain
//    lowercase texting voice, each anchored to an object, place, or time.
//    Generic lines ("i miss you") with no anchor were rejected on sight.
// 2. Score the top five on five axes (1-5 each): real-text voice,
//    concrete moment, instant recognition, restraint / no melodrama,
//    economy.
// 3. Run a pairwise tournament among the top five.
// 4. Compress the winner three times, verifying the character count of
//    every draft, and keep it inside 70-125 characters, one sentence,
//    a single terminal punctuation mark, no abbreviations with periods.
//
// Candidates
// ----------
// Parent:
//   P1 dad, i fixed the sink by myself today and stood there waiting
//      for you to say good job.
//   P2 mom, i made your soup tonight and it almost tasted right.
//   P3 i still call the house phone first even though nobody picks up
//      there anymore.
//   P4 sorry i only called when i needed something, i thought we had
//      more time than that.
//   P5 i kept your birthday voicemail and play it when the apartment
//      gets too quiet.
//
// Ex:
//   E1 you left your charger here in march and i still keep it plugged
//      in beside my bed just in case.
//   E2 i still slow down passing your street like you might be outside
//      watering the plants.
//   E3 i deleted our photos but kept the one where you're asleep on
//      the train to my sister's.
//   E4 your hoodie is still in my car because returning it felt like
//      the actual breakup.
//   E5 your song came on at the pharmacy and i just stood in the aisle
//      until it ended.
//
// Old friend:
//   F1 i saw your mom at the grocery store today and pretended i
//      didn't so i wouldn't have to ask how you're doing.
//   F2 we live ten minutes apart now and i still don't know how to
//      ask if you want to get coffee.
//   F3 i found our old group chat and read it like it was somebody
//      else's life.
//   F4 happy birthday, i typed it three times this year and deleted
//      it every time.
//   F5 i miss who i was when we talked every day more than i know
//      how to say.
//
// Apology too late:
//   A1 sorry i wasn't there at the hospital, i kept thinking i'd go
//      tomorrow.
//   A2 i was wrong at dinner and i've rehearsed fixing it in the
//      shower for a year.
//   A3 sorry i made your bad week about me, you deserved a better
//      friend that night.
//   A4 i should have believed you the first time and i'm sorry i made
//      you prove it.
//   A5 sorry i left your message on read the week your dad died, i
//      froze and then it was too late.
//
// Thank-you unsaid:
//   T1 thank you for driving me home that night and never making me
//      explain why i was crying.
//   T2 you saved me a seat every day in that class and i never told
//      you it kept me coming back.
//   T3 thanks for answering at 2am even when i only called when
//      things fell apart.
//   T4 i never thanked you for believing i'd get out of that town
//      before i believed it myself.
//   T5 thank you for feeding me that winter and pretending it was no
//      big deal.
//
// Ordinary small moment:
//   O1 i bought two coffees out of habit this morning and drank yours
//      cold at my desk.
//   O2 i still buy the big bag of rice because i forget it's just me
//      eating here now.
//   O3 the light in your old room was on tonight and for a second i
//      forgot you moved out.
//   O4 i set two plates again tonight and put yours back in the
//      cabinet without saying anything.
//   O5 i heard your laugh in the checkout line and turned around
//      before i remembered.
//
// Scoring the top five (voice / concrete / recognition / restraint /
// economy, each 1-5):
//   F1 grocery store      5 / 5 / 5 / 5 / 4 = 24
//   P1 dad and the sink   4 / 5 / 5 / 5 / 4 = 23
//   E1 charger in march   5 / 5 / 4 / 4 / 4 = 22
//   O1 two coffees        4 / 5 / 4 / 4 / 5 = 22
//   T1 the drive home     5 / 4 / 4 / 5 / 4 = 22
//
// Pairwise tournament:
//   F1 vs O1 -> F1. Two coffees is a familiar trope; pretending not to
//     see someone's mom is a confession, and confessions are what
//     unsent texts actually are.
//   P1 vs E1 -> P1. The charger hopes; the sink waits. Waiting for a
//     "good job" that will not come is the sharper, quieter moment.
//   F1 vs T1 -> F1. Gratitude is warm but safe; F1 admits something
//     slightly shameful, which is why it was never sent.
//   Final, F1 vs P1 -> F1. P1 leans on grief and a recipient who may
//     never read it. F1's recipient is alive, one text away, and the
//     sender still could not send it. Almost everyone has dodged that
//     exact conversation in a grocery store aisle, so a stranger can
//     feel they could have written it word for word. The mom, the
//     store, and "today" keep it concrete; nothing is explained.
//
// Three compressions of the winner (counts verified by running them):
//   148 chars: "hey, i saw your mom at the grocery store today and i
//     pretended i didn't see her because i didn't want to have to ask
//     how you have been doing lately."
//     Cut "hey," and the doubled "see her / because" scaffolding; the
//     text should start mid-thought, the way real ones do.
//   116 chars: "i saw your mom at the grocery store today and
//     pretended i didn't see her so i wouldn't have to ask how you're
//     doing."
//     "didn't see her" repeats what "pretended" already says.
//   108 chars: "i saw your mom at the grocery store today and
//     pretended i didn't so i wouldn't have to ask how you're doing."
//     Final. One sentence, one terminal period, no abbreviation
//     periods, inside the 70-125 target and well under the 160 cap.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "i saw your mom at the grocery store today and pretended i didn't so i wouldn't have to ask how you're doing.";

function validate(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (line.length === 0 || line.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${line.length}`);
  }
  // One sentence: exactly one terminal punctuation mark, at the end.
  const terminal = line.match(/[.!?]/g) ?? [];
  if (terminal.length !== 1 || !/[.!?]$/.test(line)) {
    throw new Error("entry must be one sentence with a single terminal mark");
  }
  if (line.trim() !== line) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(`${LINE.length} characters`);
