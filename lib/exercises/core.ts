import type { Exercise } from "../types";

/** Lower back and trunk work that keeps the head level and the spine still. */
export const core: Exercise[] = [
  {
    slug: "bird-dog",
    name: "Bird Dog",
    gear: "Mat",
    pattern: "Trunk stability",
    primary: ["lowerBack", "core"],
    secondary: ["glutes"],
    tempo: 5,
    load: "none",
    videoQuery: "bird dog exercise proper form",
    setup: [
      { part: "Space", text: "A mat's length of floor is all you need." },
      { part: "Start", text: "On hands and knees. Hands under your shoulders, knees under your hips." },
    ],
    bodyPosition: [
      { part: "Head", text: "Looking at the floor just ahead of your hands, neck in line with your back." },
      { part: "Back", text: "Flat like a table. Imagine a glass of water on your lower back that must not spill." },
      { part: "Stomach", text: "Lightly tightened, as if someone is about to poke it." },
      { part: "Hips", text: "Level. They should not tilt or twist when a leg lifts." },
      { part: "Arm and leg", text: "Reach long, only up to the height of your back — not higher." },
    ],
    cues: [
      "Slowly reach one arm forward and the opposite leg back until both are level with your back.",
      "Hold for 5 seconds. Breathe normally.",
      "Bring them back down with control, then switch to the other arm and leg. Keep switching until each side has done its reps.",
      "Go slow. This exercise is about holding still, not about moving fast.",
    ],
    mistakes: [
      "Lifting the leg too high, which arches the lower back.",
      "Hips rocking or twisting to the side as the leg goes back.",
      "Rushing the reps and skipping the hold.",
      "Looking up, which bends the neck back.",
    ],
  },
  {
    slug: "farmers-carry",
    name: "Farmer's Carry",
    aka: "Farmer's walk",
    gear: "Dumbbells",
    pattern: "Loaded carry",
    primary: ["lowerBack", "core", "forearms"],
    secondary: ["traps"],
    tempo: 2.4,
    videoQuery: "farmer's carry dumbbell proper form",
    setup: [
      { part: "Weight", text: "Pick dumbbells you can hold for the full time but that make your grip work hard by the end." },
      { part: "Path", text: "Find a clear strip of floor. If the gym is crowded, walk a short line back and forth, or march on the spot." },
      { part: "Picking up", text: "Stand between the dumbbells. Bend your knees and hips to reach them, keep your back flat, and stand up with your legs." },
    ],
    bodyPosition: [
      { part: "Head", text: "Up, eyes forward." },
      { part: "Shoulders", text: "Back and down. Don't let the weights pull them forward or up to your ears." },
      { part: "Chest", text: "Tall and proud." },
      { part: "Stomach", text: "Tight, so your body does not lean or sway." },
      { part: "Arms", text: "Straight down at your sides, dumbbells just clear of your thighs." },
    ],
    cues: [
      "Stand tall first. Then start walking.",
      "Take short, steady steps. Keep the dumbbells from swinging.",
      "Squeeze the handles hard the whole way.",
      "Set the dumbbells down the same way you picked them up: bend your legs, keep your back flat.",
    ],
    mistakes: [
      "Rounding your back to pick the weights up or put them down.",
      "Leaning to one side or letting your body sway with each step.",
      "Shoulders rolling forward as you get tired.",
      "Rushing with long strides.",
    ],
  },
];
