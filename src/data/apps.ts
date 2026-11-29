/**
 * The two apps, as every marketing page shows them (home, /first, /coach). One app does the lifting:
 * IronStack, on iPhone, Apple Watch, and iPad and Mac (coming soon). The gym board and the coach desk
 * are IronStack, not a separate app, and MissionStack isn't a product name (Mike, #290, 11-28; #409).
 * Strings marked COPY are drafts for Mike's yes; the ad's lines (Mike, 10-12) are marked as such.
 *
 * The icons are the apps' own (AppIcon.appiconset, icon-1024.png, 2026-10-15), exported to
 * public/images/icons/. Chalk is done, oxblood is now, outlines are ahead (plan §3a).
 */
export type Shot = { src: string; w: number; h: number; alt: string };

export interface StackApp {
  key: 'ironstack' | 'mealstack';
  /** The public name. */
  name: string;
  /** The app page, or '' while it isn't public. */
  href: string;
  icon: { src: string; src2x: string; alt: string };
  /** The threes (plan §3a). COPY */
  job: string;
  surface: string;
  does: string;
}

export const STACK: StackApp[] = [
  {
    key: 'ironstack',
    name: 'IronStack',
    href: '/rack/ironstack',
    icon: { src: '/images/icons/ironstack-256.png', src2x: '/images/icons/ironstack-512.png', alt: 'IronStack app icon: a loaded barbell.' },
    job: 'The lift',
    surface: 'Your wrist, and your phone',
    does: 'Log every set. Your coach can see it.',
  },
  {
    key: 'mealstack',
    name: 'MealStack',
    href: '/rack/mealstack',
    icon: { src: '/images/icons/mealstack-256.png', src2x: '/images/icons/mealstack-512.png', alt: 'MealStack app icon: the day\'s meals on a bar.' },
    job: 'The fuel',
    surface: 'Your phone, and soon your wrist',
    does: 'Times your meals around your training.',
  },
];

/** The ad's lines 5 to 8 (approved), each with a real screen. COPY: the body lines. */
export type Tile = { line: string; body: string; href: string; shot: Shot; device: 'watch' | 'phone' | 'tablet' };

export const TILES: Tile[] = [
  { line: 'Every set, on your wrist.', body: 'Log the set and run the clock from your Apple Watch.', href: '/rack/ironstack',
    device: 'watch', shot: { src: '/images/ironstack/watch-set.webp', w: 422, h: 514, alt: 'IronStack on Apple Watch: Box squat, 275 lb for 3 reps, the rest clock and Log set.' } },
  { line: 'Live in the gym.', body: 'Coming soon: put your workout on the big screen with an iPad or a Mac, and later Apple TV.', href: '/rack/ironstack',
    device: 'tablet', shot: { src: '/images/missionstack/board-ipad.webp', w: 1080, h: 751, alt: 'IronStack on iPad, on the big screen mid-set: the exercise, the set, the load and the rest clock.' } },
  // "A trainer can log for a client" joins this line once #164 is in testers' hands.
  { line: 'Coach them from the floor.', body: 'A coach sends the plan and sees every set.', href: '/coach',
    device: 'phone', shot: { src: '/images/ironstack/coach-plan.webp', w: 540, h: 1174, alt: 'Coach mode in IronStack, the lifter\'s side: Today tagged Coach\'s plan with the planned sets and Start workout.' } },
  { line: 'Fuel and plans that keep up.', body: 'Move your workout and the day\'s meals move with it.', href: '/rack/mealstack',
    device: 'phone', shot: { src: '/images/mealstack/session-moved.webp', w: 540, h: 1174, alt: 'MealStack after the workout moved: the carb surge before training, the shake after it and dinner move with it, with an Undo.' } },
];

/** How they work as one: only what's live (plan §3a). COPY */
export const TOGETHER_LIVE = [
  'IronStack tells MealStack when you train, and your day re-flows.',
];
export const TOGETHER_SOON = [
  'IronStack on iPad and Mac, in the same app. Pro covers every device.',
];
