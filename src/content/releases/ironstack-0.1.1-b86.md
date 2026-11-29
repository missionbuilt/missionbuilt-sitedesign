---
app: ironstack
version: "0.1.1"
order: 1001
changes: 16
groups: [{"title": "Badges", "slug": "badges", "leads": ["NEW: \"Back at it\" (it was \"Back under the bar\" on the shelf) can be earned again and again."]}, {"title": "Apple Watch", "slug": "apple-watch", "leads": ["FIXED: After you tapped a field, the Digital Crown could scroll the screen instead of changing the number.", "FIXED: With your iPhone out of reach, the watch took one set and then waited on \"Logged · will send\" with no..."]}, {"title": "Social", "slug": "social", "leads": ["FIXED: When Social sign-in can't finish, the sign-in screen now says so, under the Sign in with Apple button.", "FIXED: When Social can't check your iPhone at sign-in, it now says...", "FIXED: If Stack AI can't be reached, is still writing an answer, or has a fault while you sign in to Social..."]}, {"title": "Stack AI", "slug": "stack-ai", "leads": ["CHANGED: Stack AI now helps when something hurts or you're coming back from an injury.", "NEW: Some warning signs stop the help on their own, like numbness or tingling, a swollen joint, a torn...", "FIXED: Asking Stack AI for a workout in your own words, like \"give me some arm exercises\" or...", "FIXED: When a workout card ran long, Stack AI could stop partway and show no card."]}, {"title": "Welcome and starter programs", "slug": "welcome-and-starter-programs", "leads": ["CHANGED: The welcome and Meet Stack AI now say...", "NEW: The welcome says \"IronStack is for lifters 18 and over.\" Your profile's age now starts at 18.", "NEW: A starter program's page adds..."]}, {"title": "Wording", "slug": "wording", "leads": ["CHANGED: Screens that counted your place in a program as a day now say workout."]}, {"title": "Settings", "slug": "settings", "leads": ["CHANGED: Settings › About shows the one not-medical-advice line.", "NEW: In TestFlight builds, Settings › About › Check Stack AI and Social asks Apple and the servers the..."]}]
status: shipped
build: 86
---

**Stack AI helps you train around a tweak, and your watch keeps logging the exercise you're on if your iPhone drops out of reach.**

**What you will notice:**
- **Stack AI helps when something hurts.** Ask about a tweak or coming back from an injury and you get a swap, a lighter load or a shorter range, then two lines from IronStack telling you to check with your doctor. A warning sign, like numbness or chest pain, gets one line: stop.
- **Your watch finishes the exercise you're on.** If your iPhone drops out of reach, the watch keeps logging that exercise's work sets, up to 20, and hands them to your iPhone in order when it's back. Prep sets, supersets and circuits still wait for your iPhone.
- **The Crown changes the number.** After you tap Weight or Reps, the Crown turns the number instead of scrolling the page.
- **Coming back counts.** Finish a workout 10 days or more after your last one and "Back at it" is yours, every time.
- **Social sign-in tells you what went wrong.** No more silent failures, and nothing ever tells you to reinstall.
- **Workout cards come with the answer.** Ask Stack AI to put a workout together and the card shows up, not just a promise of one.

**Try this:**
1. Ask Stack AI "my knee hurts on squats, what can I do today?" You should get a swap or a lighter plan, with the two doctor lines at the end.
2. Start a workout, leave your iPhone in another room, and log three sets of the same exercise on the watch. Walk back and check that all three are on your iPhone.
3. Ask Stack AI "give me some arm exercises as cards." The card should come with the answer.

**What to test:**
- **The Crown:** turn the Digital Crown on Weight, Reps, RPE and the timer, on the Set page and in the Edit set sheet. Each should change its number, not scroll the page. Weight and Reps are fixed in this build. Tell us which ones still scroll.
- **A superset on the watch:** run a superset or a circuit from the watch with your iPhone nearby. Tell us if the watch stops moving on to the next exercise or the rest, and what the screen said.
- **Your iPhone out of reach:** log a few sets on the watch, then come back. Tell us if any set is missing, out of order or logged twice.
- **Pain questions:** ask about a tweak in your own words. Tell us if an answer is missing the doctor lines, or if an ordinary question about soreness gets a stop line.

**Known:**
- Prep sets, supersets and circuits still wait for your iPhone when it's out of reach, and the watch says so.
- Coach mode shows "of 10" lifters. That isn't the real limit. Coaching details are coming soon, and a later build fixes the number.
- The Crown on the RPE picker, the Clock page's ±15 s and the work timer isn't fixed yet.

## Every change in this build

### Badges

- **NEW: "Back at it" (it was "Back under the bar" on the shelf) can be earned again and again.** Finish a workout 10 days or more after your last one and it's yours again: from the second time the badge shows a count, and the shelf says how many times and when the last one was. On Stacked it tells you what you lifted last time; after barbell work it says "Back under the bar". Your first workout in IronStack and workouts brought in from another app don't earn it. Both comeback badges now need 10 days away, not 14, and it shows on Home's recap for the rest of the day. If your first IronStack workout after bringing in history was your only comeback, the badge waits for your next one.

### Apple Watch

- **FIXED:** After you tapped a field, the Digital Crown could scroll the screen instead of changing the number: Weight and Reps on the set screen and in Edit set, and the time in the clock settings. On those, a tap now keeps the Crown on the number. The RPE picker, the Clock page's ±15 s and the work timer are unchanged in this build.
- **FIXED:** With your iPhone out of reach, the watch took one set and then waited on "Logged · will send" with no way on. Now, once your iPhone has been out of reach for 10 seconds, the card says "iPhone out of reach. Sets will go to it when it's back." and the next work set of the same exercise comes up, so you keep logging. Its weight and reps show "–": turn the Crown to set them, or leave them and your iPhone logs what the plan says. Up to 20 sets wait on the watch and reach your iPhone in order when it's back, and your iPhone says "N sets came from your watch" (it now does for any watch set that arrives late, with "Keep going without your iPhone" off too). Prep sets, supersets and circuits still wait for your iPhone, and the watch says so.

### Social

- **FIXED: When Social sign-in can't finish, the sign-in screen now says so, under the Sign in with Apple button.** Before, it could drop you back at the button with nothing said.
- **FIXED:** When Social can't check your iPhone at sign-in, it now says "IronStack couldn't check this iPhone with Apple. Try again later." Before, it could tell you to delete and reinstall IronStack, which would have erased your training log. No screen in the app says that now.
- **FIXED:** If Stack AI can't be reached, is still writing an answer, or has a fault while you sign in to Social, the sign-in screen now says which, and the sign-in is not sent. Before, it went to Social anyway and came back with the wrong reason.

### Stack AI

- **CHANGED:** Stack AI now helps when something hurts or you're coming back from an injury: a swap, a lighter load, a shorter range of motion. Every answer about pain or an injury ends with two lines from IronStack: "Stack AI isn't a doctor. Check with your doctor before you try any of this." and "You're in charge of your training. Listen to your body, and if it hurts, stop."
- **NEW:** Some warning signs stop the help on their own, like numbness or tingling, a swollen joint, a torn muscle, a hit to the head, dizziness, chest pain or trouble breathing. Others count once you've said something hurts in the same chat, like a pop, a snap, or pain that's sharp or getting worse. The answer is then only "Stop training and see a doctor." or, for chest pain or a tight or heavy chest, trouble breathing, fainting or passing out, numbness in the groin, very dark urine, severe muscle pain after a workout, or bladder or bowel trouble with back pain, "Stop now and get emergency care." There's no card and nothing under it. When your iPhone spots the sign, nothing is sent to Stack AI; when Stack AI spots it, from something you said earlier in the chat, it answers the same way.
- **FIXED:** Asking Stack AI for a workout in your own words, like "give me some arm exercises" or "put my biceps work together as cards", could end with "I'll put it together as cards below" and no card. Asks to put together, build, write, make or give you a workout or exercises now get the room a whole workout card needs, so the card comes with the answer. Questions about a lift, like "what's my best curl", are answered as before.
- **FIXED: When a workout card ran long, Stack AI could stop partway and show no card.** Now it tries once more with room for the whole card. If it still runs long, it says "That answer ran long and got cut off. Ask again, and narrower if you can."

### Welcome and starter programs

- CHANGED: The welcome and Meet Stack AI now say "IronStack isn't medical advice. You train at your own risk. If something hurts, check with your doctor before you train on it."
- **NEW: The welcome says "IronStack is for lifters 18 and over." Your profile's age now starts at 18.** An age under 18 saved before is cleared, so the field reads as not set.
- NEW: A starter program's page adds "You're in charge of your training. Listen to your body, and if it hurts, stop."

### Wording

- **CHANGED:** Screens that counted your place in a program as a day now say workout: "Workout 3 of 5", "Week 2, workout 3", "Load workout 1 for today", "Back to Workout 2 · Bench and rows", "Which workout is this?" and the rest.

### Settings

- **CHANGED: Settings › About shows the one not-medical-advice line.** The two longer paragraphs under it are gone.
- **NEW:** In TestFlight builds, Settings › About › Check Stack AI and Social asks Apple and the servers the questions a Stack AI answer and a Social sign-in depend on, and says PASS or FAIL for each. If one fails, take a screenshot and send it with TestFlight's feedback.
