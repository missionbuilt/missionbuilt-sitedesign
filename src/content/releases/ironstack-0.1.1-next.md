---
app: ironstack
version: "0.1.1"
order: 1001
changes: 51
groups: [{"title": "Digital resistance", "slug": "digital-resistance", "leads": ["NEW (PROPOSED): Digital is a new load shape in the set sheet, offered on cable and machine lifts, and on...", "NEW (PROPOSED): Eccentric takes an Up and a Down weight.", "NEW (PROPOSED): Adaptive is a switch under Eccentric, Chains and Inverse.", "NEW (PROPOSED): Every change on a Digital set shows a line with Undo for 8 seconds, like...", "NEW (PROPOSED): The next set opens on the mode of the set before it, and a lift you set to Digital opens on...", "NEW (PROPOSED): My gym has a Digital section where you pick your machine.", "NEW (PROPOSED): A digital set reads like it was set, on the set row, in History and on the Undo line, for...", "NEW (PROPOSED): The watch's Set page shows a digital set's reading above Log set, like \"120/150 × 5\".", "NEW (PROPOSED): Sets that don't count for records (Chains, Inverse, Iso and Spotter) never move your...", "CHANGED (PROPOSED): Stack AI's read of your recent workouts and training profile leaves out Chains, Inverse..."]}, {"title": "Stack AI", "slug": "stack-ai", "leads": ["NEW (PROPOSED): Your Stack AI allowance is a share, not a count.", "CHANGED (PROPOSED): When you've used up today's or this month's allowance, Stack AI says so once and says...", "CHANGED (PROPOSED): When the month is used up, IronStack shows the month line before your next ask and offers...", "NEW (PROPOSED): Press and hold an answer and choose Select Text to pick a word or phrase and copy just that.", "CHANGED (PROPOSED): Pain and warning-sign checks use one list, on your iPhone and in Stack AI.", "CHANGED (PROPOSED): Stack AI names a program's workouts Workout A or Workout 1, unless the program you gave...", "FIXED (PROPOSED): Delete all now stops a Stack AI question that is still being answered, so nothing from it..."]}, {"title": "Bringing history in", "slug": "bringing-history-in", "leads": ["CHANGED (PROPOSED): \"Bring my history from another app\" opens a short step first...", "NEW (PROPOSED): A count shows while your file is read, with Cancel.", "NEW (PROPOSED): A file IronStack can't read says \"IronStack can't read that file\", says what it does read...", "FIXED (PROPOSED): A file with over 10,000 workouts brings in the newest 10,000, not the first 10,000 in the...", "NEW (PROPOSED): After the import, \"Your history is in\" shows your workout count and dates, your last workout...", "NEW (PROPOSED): If you pick Not now, Home says once how to come back: Plan, then + › Bring in.", "FIXED (PROPOSED): A file that mixes kilos and pounds keeps each set's own unit, and 100 kg you imported then..."]}, {"title": "Insights and records", "slug": "insights-and-records", "leads": ["FIXED (PROPOSED): A rounded +1% now has its up arrow on Insights.", "FIXED (PROPOSED): Insights shows no year-over-year comparison unless your log began by January 1 of last year.", "FIXED (PROPOSED): Records compare loads to the half pound, so the same weight from a file, the weight pad and..."]}, {"title": "Today and Plan", "slug": "today-and-plan", "leads": ["FIXED (PROPOSED): The Finish question names a lift once (\"Squat: 4 × 5 · 225 lb\"), not twice.", "FIXED (PROPOSED): After a skipped prep ladder, Change planned sets gives each plan line its own weight...", "FIXED (PROPOSED): The line after a log names the lift the way its card does (\"Squat\", not \"Back Squat\").", "FIXED (PROPOSED): Home no longer offers the workout you just finished again with Load it.", "CHANGED (PROPOSED): The Plan card's Next line says a starter's place once, like \"Next."]}, {"title": "Wording", "slug": "wording", "leads": ["CHANGED (PROPOSED): Today's \"Score your lifts\" card is gone, and setup and Settings no longer ask for your...", "CHANGED (PROPOSED): The ten starter programs name their workouts \"Week 3, workout 1\", and Powerlifting's are...", "CHANGED (PROPOSED): Where a workout was called a day, the coach report, How this works and the three tonnage...", "CHANGED (PROPOSED): One word each across IronStack.", "CHANGED (PROPOSED): The Social sign-in line is...", "CHANGED (PROPOSED): A lone dash for a missing number is read as \"none\" by VoiceOver."]}, {"title": "Stacked and Settings", "slug": "stacked-and-settings", "leads": ["NEW (PROPOSED): Stacked leads with Done until you have spotters.", "CHANGED (PROPOSED): Past three new badges, Stacked shows \"+2 more\" (the number it has) that opens Badges with...", "NEW (PROPOSED): When an export can't be written, Your data says...", "NEW (PROPOSED): A Social sign-in that fails, a restore that fails and a purchase Apple couldn't confirm each...", "NEW (PROPOSED): In TestFlight builds, About › Diagnostics has Copy results, and a FAIL says to copy the...", "CHANGED (PROPOSED): Exercise info shows the cue card only, with no demo clip.", "FIXED (PROPOSED): In dark mode, link-colored text on forms and sheets (Coach screens, Plan settings, Report)...", "FIXED (PROPOSED): VoiceOver reads a pace over two minutes with its seconds (\"every 2 minutes 30 seconds\")."]}, {"title": "Apple Watch", "slug": "apple-watch", "leads": ["FIXED (PROPOSED): The Digital Crown changes the number on the RPE picker (on the Set page and in Edit set)...", "FIXED (PROPOSED): Today's START stays whole at the bottom of the 40 mm watch, at every text size, and the...", "FIXED (PROPOSED): With your iPhone out of reach, Start says \"Starting…\", then...", "CHANGED (PROPOSED): After the workout, the watch's Stacked screen asks \"How did it feel?\" with Done on one..."]}, {"title": "Accessibility", "slug": "accessibility", "leads": ["FIXED (PROPOSED, the product lead words it): VoiceOver reads a set in the unit shown (kilos on a kilo lift)."]}]
status: in-progress
---

**Log a digital machine the way it ran, see your Stack AI allowance as a share, and bring your history in step by step.**

**What you will notice:**
- **Digital is a new shape.** On a cable or machine lift, pick Digital and a mode: Constant, Eccentric, Chains, Inverse, Iso or Spotter. Add your machine in My gym and Digital shows on every exercise.
- **Sets read the way they ran.** Eccentric takes the weight you lift and the weight you lower, and the set row, History and share cards show "120 up / 150 down × 5", "100 + chains 30 × 6" or "Iso 0.5 m/s × 8".
- **Records count steady loads.** Constant and Eccentric sets with the spotter off count toward records and your estimated max, because a steady load compares cleanly from one set to the next. Every Digital set still counts in your log.
- **Your Stack AI allowance is a share.** The chat menu says what's left today and this month, and when each resets.
- **Bringing your history in has steps.** Where your old app keeps its export, a count while the file reads, and every workout in front of you before anything goes in your log.
- **The watch tells you when your iPhone is away.** Start says so within 10 seconds instead of waiting.

**Try this:**
1. Pick a cable or machine lift, switch it to Digital, choose Eccentric, set Up to 120 and Down to 150, and log 5 reps. The row should read "120 up / 150 down × 5".
2. Change Down, then tap Undo within 8 seconds. Down should go back to what it was.
3. Open the Stack AI chat menu. You should see today's and this month's allowance as a percent, each with when it resets.
4. Bring in an export from another app: Plan, then + › Bring in. You should see every workout before any of it goes in your log.

**What to test:**
- **Every Digital mode at your largest text size:** tell us anything clipped or cut off.
- **A Digital set in History and on a share card:** tell us anything that reads wrong.
- **Kilos:** switch to kg and log an Eccentric set. Tell us if a number looks off.
- **Start on the watch with your iPhone in another room:** tell us what it said, and when.

**Known:**
- **Stack AI leaves out Chains, Inverse, Iso and Spotter sets for now,** and doesn't suggest Digital sets yet.
- **The watch:** your watch shows a Digital set's reading. Change modes on your iPhone.
- **After installing this build, don't go back to an older one from TestFlight.** An older build can't read the new Digital setting and erases your exercise notes.

## Every change in this build

### Digital resistance

- **NEW (PROPOSED):** Digital is a new load shape in the set sheet, offered on cable and machine lifts, and on every lift once My gym has a digital machine. It has six modes: Constant, Eccentric, Chains, Inverse, Iso and Spotter.
- **NEW (PROPOSED): Eccentric takes an Up and a Down weight.** Down follows Up until you change it, and "Same as up" puts it back. Chains and Inverse take an amount in pounds, kilos or percent, and Iso takes a speed from 0.1 to 1.0 m/s with an optional "+ Down weight".
- **NEW (PROPOSED): Adaptive is a switch under Eccentric, Chains and Inverse.** Spotter is a mode with a weight, and "+ Add weight" is gone under Iso, where the motor sets the force.
- **NEW (PROPOSED):** Every change on a Digital set shows a line with Undo for 8 seconds, like "Down changed to 150 lb.", "Adaptive on.", "Down weight removed." or "Weight changed to 120 lb.".
- **NEW (PROPOSED):** The next set opens on the mode of the set before it, and a lift you set to Digital opens on Digital from then on.
- **NEW (PROPOSED): My gym has a Digital section where you pick your machine.** With one in your gym, Digital shows on every exercise and a digital set gets a Machine row. Take the machine out and the chip goes, and sets you already logged keep their Digital settings.
- **NEW (PROPOSED):** A digital set reads like it was set, on the set row, in History and on the Undo line, for example "120 up / 150 down × 5", "100 + chains 30 × 6" and "Iso 0.5 m/s × 8". History tags Digital sets once per date. VoiceOver says them in words. Share cards never show your machine.
- **NEW (PROPOSED): The watch's Set page shows a digital set's reading above Log set, like "120/150 × 5".** The Crown changes the main weight only, and Down follows it only while Down still equals Up. Change modes on your iPhone.
- **NEW (PROPOSED):** Sets that don't count for records (Chains, Inverse, Iso and Spotter) never move your estimated max, a record, a badge or a "most" suggestion. Pounds moved counts the weight times reps only, and Eccentric counts on its lift weight.
- **CHANGED (PROPOSED):** Stack AI's read of your recent workouts and training profile leaves out Chains, Inverse, Iso and Spotter sets and their notes for now.

### Stack AI

- **NEW (PROPOSED): Your Stack AI allowance is a share, not a count.** The chat menu says "Today: 40% left, resets in 5 hours" or "This month: 72% left, resets Dec 1", and Settings › Stack AI has one row, Allowance. The dollar, turn and token rows moved to About › Diagnostics.
- **CHANGED (PROPOSED):** When you've used up today's or this month's allowance, Stack AI says so once and says when it resets in your own time zone. Photos and files, an allowance it can't place, and an outage for everyone each have their own line, and every one ends with "Everything else in IronStack works as usual."
- **CHANGED (PROPOSED):** When the month is used up, IronStack shows the month line before your next ask and offers neither a question nor a read.
- **NEW (PROPOSED): Press and hold an answer and choose Select Text to pick a word or phrase and copy just that.** Copy and Share still take the whole answer.
- **CHANGED (PROPOSED): Pain and warning-sign checks use one list, on your iPhone and in Stack AI.** "Torn a PR" no longer stops Stack AI on its own, "back squatting" is no longer read as back pain, and "hands torn up from deadlifts" and "legs feel torn apart" now stop it.
- **CHANGED (PROPOSED):** Stack AI names a program's workouts Workout A or Workout 1, unless the program you gave it names them differently.
- **FIXED (PROPOSED):** Delete all now stops a Stack AI question that is still being answered, so nothing from it comes back after the delete.

### Bringing history in

- **CHANGED (PROPOSED):** "Bring my history from another app" opens a short step first, "Bring your workouts with you", with where Hevy, Strong and JuggernautAI keep their exports, then Choose file. Not now comes last.
- **NEW (PROPOSED): A count shows while your file is read, with Cancel.**
- **NEW (PROPOSED):** A file IronStack can't read says "IronStack can't read that file", says what it does read, and offers Choose another file or Have Stack AI read this file. You see every workout before anything goes in your log.
- **FIXED (PROPOSED):** A file with over 10,000 workouts brings in the newest 10,000, not the first 10,000 in the file, and the preview says so. It also says how many workouts are already in your log and how many rows couldn't be read.
- **NEW (PROPOSED):** After the import, "Your history is in" shows your workout count and dates, your last workout, three records and your units. It then offers Badges from your history, and a program step: Make it my program, Pick a starter program, Build one from your last weeks, or No program.
- **NEW (PROPOSED): If you pick Not now, Home says once how to come back: Plan, then + › Bring in.**
- **FIXED (PROPOSED):** A file that mixes kilos and pounds keeps each set's own unit, and 100 kg you imported then lift again no longer reads as a new record.

### Insights and records

- **FIXED (PROPOSED): A rounded +1% now has its up arrow on Insights.**
- **FIXED (PROPOSED): Insights shows no year-over-year comparison unless your log began by January 1 of last year.**
- **FIXED (PROPOSED):** Records compare loads to the half pound, so the same weight from a file, the weight pad and the watch no longer counts as a new heaviest.

### Today and Plan

- **FIXED (PROPOSED): The Finish question names a lift once ("Squat: 4 × 5 · 225 lb"), not twice.**
- **FIXED (PROPOSED):** After a skipped prep ladder, Change planned sets gives each plan line its own weight, "N of M done" counts only the steps you did, and the board lists no phantom sets for them.
- **FIXED (PROPOSED): The line after a log names the lift the way its card does ("Squat", not "Back Squat").**
- **FIXED (PROPOSED): Home no longer offers the workout you just finished again with Load it.** It offers Pick another instead.
- **CHANGED (PROPOSED):** The Plan card's Next line says a starter's place once, like "Next: Week 3, workout 1 · Squat and press".

### Wording

- **CHANGED (PROPOSED):** Today's "Score your lifts" card is gone, and setup and Settings no longer ask for your sex. IronStack never showed a strength score, so neither was doing anything for you.
- **CHANGED (PROPOSED):** The ten starter programs name their workouts "Week 3, workout 1", and Powerlifting's are Squat, Bench and Deadlift. Workouts you already loaded keep their names.
- **CHANGED (PROPOSED):** Where a workout was called a day, the coach report, How this works and the three tonnage badges now say workout: "Big workout", "Bigger workout" and "Fifty thousand in one workout". Your badges stay earned.
- **CHANGED (PROPOSED):** One word each across IronStack: "Support from spotters", "Your exercises", "a piece of gear", "Use for Today", "this iPhone", and "Pair with an explosive move". A coach's tag reads "1 day late" or "3 days early".
- **CHANGED (PROPOSED):** The Social sign-in line is "The few people you train with, by invite only. One thing to give: support." and no longer names another app.
- **CHANGED (PROPOSED): A lone dash for a missing number is read as "none" by VoiceOver.**

### Stacked and Settings

- **NEW (PROPOSED): Stacked leads with Done until you have spotters.** Sharing is a smaller second line, and its tap says what Social is before Sign in with Apple.
- **CHANGED (PROPOSED):** Past three new badges, Stacked shows "+2 more" (the number it has) that opens Badges with the newest first, under the heading Latest. "What you did" reads "3 sets · top 315 × 5".
- NEW (PROPOSED): When an export can't be written, Your data says "Couldn't write the export. Try again, or free up some space on your iPhone." and Delete all says "Couldn't write the export, so nothing was deleted. Try again."
- **NEW (PROPOSED):** A Social sign-in that fails, a restore that fails and a purchase Apple couldn't confirm each say what to do next.
- **NEW (PROPOSED):** In TestFlight builds, About › Diagnostics has Copy results, and a FAIL says to copy the results or take a screenshot and send it with Share Beta Feedback.
- **CHANGED (PROPOSED): Exercise info shows the cue card only, with no demo clip.**
- **FIXED (PROPOSED):** In dark mode, link-colored text on forms and sheets (Coach screens, Plan settings, Report) is easier to read: the sections sit on IronStack's own card color.
- **FIXED (PROPOSED): VoiceOver reads a pace over two minutes with its seconds ("every 2 minutes 30 seconds").**

### Apple Watch

- **FIXED (PROPOSED):** The Digital Crown changes the number on the RPE picker (on the Set page and in Edit set), the Clock page's ±15 s and the work timer's length before it starts, instead of scrolling the page. It does after a tap on the page, and after you swipe to the Clock from the Set page.
- **FIXED (PROPOSED):** Today's START stays whole at the bottom of the 40 mm watch, at every text size, and the Stacked feel buttons, Done, the clock settings and the Workout rows are 44 pt taps.
- **FIXED (PROPOSED):** With your iPhone out of reach, Start says "Starting…", then "iPhone out of reach. Open IronStack on your iPhone." after 10 seconds, instead of sitting there. After 2 minutes it gives up and offers Start again, so an old Start never begins a workout hours later.
- **CHANGED (PROPOSED):** After the workout, the watch's Stacked screen asks "How did it feel?" with Done on one page and the numbers whole on the next. After the iPhone ends a workout, Done comes first and the numbers follow on the next page.

### Accessibility

- **FIXED (PROPOSED, the product lead words it): VoiceOver reads a set in the unit shown (kilos on a kilo lift).**
