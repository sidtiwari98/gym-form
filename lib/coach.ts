/**
 * The coaching behind the plan, written down so the app answers the questions
 * instead of someone having to be asked again.
 *
 * A string is a paragraph; an array of strings is a bullet list.
 */
export type Block = string | string[];
export type Note = { q: string; a: Block[] };
export type Topic = { title: string; notes: Note[] };

export const COACH: Topic[] = [
  {
    title: "How the plan works",
    notes: [
      {
        q: "What is the plan, in short?",
        a: [
          "Four sessions, always in the same order: Upper 1, Lower 1, Upper 2, Lower 2. Then back to Upper 1.",
          "Every exercise is 3 sets. Each session takes 45–50 minutes of lifting, after a 10-minute warm-up.",
          "The goal is muscle and strength. The target is 4 visits a week.",
        ],
      },
      {
        q: "Which session do I do today?",
        a: [
          "The one the home screen shows as Next. There are no fixed weekdays.",
          "When you finish, tap Done at the bottom of the session. The app then moves to the next one.",
          "You can open any session from the list if you want a different one. Tapping Done there continues the order from that session.",
        ],
      },
      {
        q: "I missed a day, or a whole week. What now?",
        a: [
          "Nothing is lost. Just do the Next session when you return. Never skip ahead and never try to do two sessions in one visit.",
          "If you were away for 7 days or more, use about 10% less weight for that first session back. Go back to normal weights the session after. The home screen reminds you when this applies.",
        ],
      },
      {
        q: "What if I only make 2 or 3 visits in a week?",
        a: [
          "Keep following the order. It still works.",
          [
            "4 visits: every muscle is trained twice a week. This is the target.",
            "3 visits: every muscle about 1.5 times a week. Still good progress.",
            "2 visits: every muscle once a week. Enough to hold what you have, with slow progress.",
          ],
          "If most weeks turn into 2 visits for a month or more, the plan should change to two full-body sessions. That trains every muscle twice a week even on 2 visits.",
        ],
      },
      {
        q: "Can I train two days in a row?",
        a: [
          "Yes. Upper and lower sessions use different muscles, so back-to-back days are fine.",
          "Try not to train more than 3 days in a row. Take at least 2 rest days a week.",
        ],
      },
      {
        q: "Why upper/lower and not one muscle group per day?",
        a: [
          "A muscle-group split trains each muscle once per round. That only works if you never miss a day in a 5-day week.",
          "With upper/lower, each muscle comes round twice as often. If you miss days, you lose much less.",
          "Both upper days include chest, back and shoulders in full. So no muscle depends on making one particular day.",
        ],
      },
      {
        q: "Where did the arms day go?",
        a: [
          "It is spread out. Biceps and triceps get a pair of exercises at the end of Upper 1, Upper 2 and Lower 1.",
          "That is 9 direct sets a week for each, over three days. Biceps also work in every row and pulldown, and triceps in every press.",
        ],
      },
    ],
  },
  {
    title: "During a session",
    notes: [
      {
        q: "How do I warm up?",
        a: [
          "Do 10 minutes of light cardio. Then do one light set of the first exercise, at about half your normal weight.",
          "You do not need a warm-up set for every exercise. One or two easy reps to check the machine setting is enough.",
        ],
      },
      {
        q: "How long do I rest between sets?",
        a: [
          [
            "About 2 minutes on the big lifts. These are the first four exercises of each upper day, and the squat and leg press.",
            "About 60 seconds on everything else.",
          ],
          "Each exercise page shows its own rest time. Resting enough on the big lifts matters: cutting rest short means fewer reps and slower progress.",
        ],
      },
      {
        q: "What does \"back to back\" mean?",
        a: [
          "Two exercises done as a pair. Do one set of the first, then go straight to the second with no rest. Then rest 60 seconds. That is one round. Do 3 rounds.",
          "It saves time because the two exercises use different muscles, so one rests while the other works.",
          "In the session list, pairs are shown together inside one outlined box.",
        ],
      },
      {
        q: "Should the weight go up on every set?",
        a: [
          "No. Use the same weight for all 3 sets. The weight goes up from one session to the next, not from one set to the next.",
          "Muscle grows from hard sets. A hard set ends when you could do only 1 or 2 more reps. If you raise the weight each set, the first sets are too easy and only the last one counts.",
          "Example: your best flat dumbbell press is 12.5 kg. Do a light warm-up set with about 7.5 kg. Then do all 3 sets with 12.5 kg. You might get 8, 7, 6. Stay at 12.5 kg until you get 10, 10, 10. Then move to 15 kg.",
          "If your first set with a weight gives 5 reps or fewer, it is too heavy for now. Use the next weight down for all 3 sets.",
          "The one lighter set is the warm-up before the first exercise. It does not count as one of the 3.",
        ],
      },
      {
        q: "How hard should each set be?",
        a: [
          "Stop when you could do only 1 or 2 more reps with good form. The last reps should be slow and hard, but still clean.",
          "If you finish a set and feel you had 4 or more reps left, the weight is too light.",
          "Do not grind to total failure on squats or presses. It adds risk and little benefit.",
        ],
      },
      {
        q: "When do I add weight?",
        a: [
          "Each exercise has a rep range, like 6–10. Start with a weight you can do for the low number.",
          "Use that same weight for all 3 sets. Your reps will drop a little from set to set, like 9, 8, 7. That is normal.",
          "Keep that weight until you hit the top number on all 3 sets. Then go up by the smallest step next time. Your reps will drop back toward the low number, and you build up again.",
          "Save your weight on each exercise page, so you know where you are next time. The rule for that exercise is written under it.",
          "If a set falls below the low number, the weight is too heavy. Go down one step.",
        ],
      },
      {
        q: "How fast should I move the weight?",
        a: [
          "Lift in about 1 second. Lower in about 2–3 seconds. Never drop or bounce the weight.",
          "Breathe out as you push or pull. Breathe in as you lower.",
        ],
      },
      {
        q: "I am short on time today.",
        a: [
          "Skip the last block of the session. On upper days and Lower 1, that is the arm pair. On Lower 2, it is the farmer's carry.",
          "Do not rush the rests on the big lifts to save time. Dropping the last block costs you less.",
        ],
      },
      {
        q: "A machine is taken. What do I do?",
        a: [
          "Do the next exercise and come back. The order inside a session is a guide, not a rule. Just keep the first big lift early.",
          [
            "Cable face pull and rope pushdown both use a cable with a rope. In a crowded gym, do both pairs of Upper 1 at one cable station.",
            "Pec deck fly and rear delt fly are the same machine. You only turn around.",
            "No space to walk for the farmer's carry? Walk a short line back and forth, or march on the spot.",
          ],
        ],
      },
      {
        q: "Which grip or foot position do I use?",
        a: [
          [
            "Seated row, Upper 1: narrow handles, palms facing each other, elbows close to your sides. This hits the lats more.",
            "Seated row, Upper 2: wide handles, palms down, elbows flared out. This hits the middle back more. If the machine has only one grip, use it on both days.",
            "Shoulder press: the neutral handles, palms facing each other, if the machine has them. It is kinder to the shoulder. Seat set so the handles start at about ear level.",
            "Leg press, Lower 1: feet in the middle of the plate. This is for the quads.",
            "Leg press, Lower 2: feet high and wide. This moves the work to the glutes and hamstrings.",
          ],
        ],
      },
      {
        q: "Where do I save my machine settings?",
        a: [
          "On each exercise page, in the box called \"Machine set to\". Write it once, like \"5\" or \"L and 2nd hinge\". It shows every time you open that exercise, and in the session list.",
          "There is also a note box on every exercise for anything else you want to remember.",
        ],
      },
    ],
  },
  {
    title: "Your body",
    notes: [
      {
        q: "How does the plan protect my lower back?",
        a: [
          "Your lower back is a bit delicate, so the plan avoids lifts that load it heavily while bent over.",
          [
            "No deadlifts and no bent-over barbell rows.",
            "Rows are done on the machine with your chest on the pad, so the back does no work.",
            "Shoulder presses are done seated with your back supported.",
            "The squat is on the Smith machine, with your feet a little forward to keep your back upright.",
          ],
          "The lower back is still trained, in safe ways: bird dog on Lower 1 and farmer's carry on Lower 2. Squats also work it.",
        ],
      },
      {
        q: "Why are there no back extensions?",
        a: [
          "They made you dizzy. That comes from hanging head-down and coming back up, not from anything being wrong with you.",
          "Nothing in this plan puts your head below your hips. Bird dog and farmer's carry replace the back extension.",
          "If you ever get dizzy on other exercises, or when standing up in daily life, see a doctor.",
        ],
      },
      {
        q: "Something hurts. Is that normal?",
        a: [
          [
            "A dull ache in the muscle a day or two after training is normal. It fades as you get regular.",
            "A burn in the muscle during the last reps is normal.",
            "A sharp pain, a pain in a joint, or a pain that shoots or tingles is not normal. Stop that exercise for the day.",
          ],
          "If the same sharp pain comes back next session, leave that exercise out and get it checked.",
        ],
      },
      {
        q: "What about fat loss? Do I need more cardio?",
        a: [
          "No. Fat loss comes mostly from eating a little less, not from cardio.",
          [
            "Keep the 10-minute warm-up. That is enough cardio for now.",
            "Eat protein at every meal. It protects muscle while you lose fat.",
            "Trim portions slightly, mainly from sugary drinks, snacks and fried food.",
          ],
          "A slow loss of about half a kilo a week lets you keep getting stronger at the same time.",
        ],
      },
      {
        q: "How much does sleep and food matter?",
        a: [
          "A lot. Muscle is built while you rest, not while you lift.",
          [
            "Aim for 7–8 hours of sleep.",
            "Eat a protein-rich meal within a few hours after training.",
            "Drink water through the session.",
          ],
        ],
      },
      {
        q: "Do I need a lighter week now and then?",
        a: [
          "Only if you train 6–8 weeks in a row without a break. Then take one easy week: same exercises, about 60% of your usual weights.",
          "If your weeks are on and off anyway, those breaks already do this job. You do not need to plan one.",
        ],
      },
    ],
  },
  {
    title: "The numbers",
    notes: [
      {
        q: "How many sets does each muscle get in a week?",
        a: [
          "At 4 visits a week:",
          [
            "Chest: 12 sets, trained 2 times",
            "Back: 12 sets, trained 2 times",
            "Shoulders: 15 sets, trained 2 times",
            "Biceps: 9 direct sets, trained 3 times",
            "Triceps: 9 direct sets, trained 3 times",
            "Quads: 12 sets, trained 2 times",
            "Hamstrings: 6 sets, plus 3 from the high-feet leg press, trained 2 times",
            "Calves: 6 sets, trained 2 times",
            "Lower back and core: 6 sets, trained 2 times",
          ],
          "For building muscle, 10–20 hard sets a week per big muscle is the useful range. Chest, back, shoulders and quads are all inside it.",
          "At 3 visits you get about three quarters of these numbers. At 2 visits, half.",
        ],
      },
      {
        q: "What is not perfect in this plan?",
        a: [
          [
            "Time is tight. Upper 2 is the longest session at about 50 minutes of lifting.",
            "Hamstrings have no deadlift-type move. The high-feet leg press covers most of it. This is the price of protecting your lower back.",
          ],
        ],
      },
      {
        q: "What should change later?",
        a: [
          [
            "After 2–3 months of regular bird dogs and carries: if your back feels stronger, test a light dumbbell Romanian deadlift on Lower 2 for the hamstrings.",
            "When the assisted pull-up needs very little assist: move to unassisted pull-ups.",
            "When the Smith machine squat feels steady and strong: you can try a free barbell squat with a light bar.",
            "If your weeks keep dropping to 2 visits: switch to two full-body sessions.",
          ],
        ],
      },
    ],
  },
  {
    title: "The app",
    notes: [
      {
        q: "Where is my data saved?",
        a: [
          "On this phone only. Your place in the queue, your weights, machine settings and notes are stored inside this app's browser storage.",
          "There is no account and nothing is sent anywhere. App updates do not touch your data.",
          [
            "Deleting the home screen shortcut wipes it.",
            "A new phone starts empty.",
            "A change of web address starts empty.",
            "Safari and the home screen shortcut keep separate data. Always open the app from the same shortcut.",
          ],
        ],
      },
      {
        q: "How do I back up my data?",
        a: [
          "Open Back up and restore from the home screen. Tap Back up now, then save the text to your Notes app. It holds your weights, machine settings, notes and your place in the queue.",
          "Do it about once a month, and before you delete the shortcut or change phones.",
          "To get it back, copy that text, paste it into the Restore box and tap Restore. This replaces whatever is on the phone at that moment.",
        ],
      },
      {
        q: "How do I see an exercise done properly?",
        a: [
          "Open the exercise. The drawing plays the movement, and you can pause or drag through it.",
          "Below it, \"Watch real videos of this\" opens a YouTube search for that exact exercise and its proper form. Pick a video from a known coach or physio channel.",
          "Under that are the machine setup, your body position from head to toe, the form cues and the common mistakes.",
        ],
      },
    ],
  },
];
