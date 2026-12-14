// "source" on any data scene shows a small "Source: …" line (required for quoted numbers, playbook C6)
type Src = { source?: string };

export type Scene =
  | Base & { type: "title"; title: string; kicker?: string }
  | Base & { type: "statement"; text: string; highlight?: string[]; strike?: string } // strike = old idea crossed out first
  | Base & Src & { type: "list"; heading: string; items: string[] }
  | Base & Src & { type: "number"; value: number; label: string; prefix?: string; suffix?: string }
  | Base & Src & { type: "dashboard"; channel: string; stats: { label: string; value: string }[] }
  | Base & { type: "flow"; heading?: string; steps: string[] }
  | Base & { type: "calendar"; heading: string; days: string[] }
  | Base & { type: "outro"; text: string; sub?: string }
  // Real screenshot (file in public/), zoom towards focus box [x, y, w, h] in 0–1 units of the image.
  // srcW/srcH are filled in by make_episode.py from the real file; never set them by hand.
  | Base & { type: "screen"; image: string; focus?: [number, number, number, number]; label?: string; aspect?: number; srcW?: number; srcH?: number; clickAt?: number; pointAt?: [number, number];
      // "document": real source page, the focus sentence highlighted, everything else blurred (Sunny V2 style)
      mode?: "app" | "document"; url?: string;
      // boxes [x,y,w,h] 0–1 to blur out (e.g. titles of videos that are not live);
      // add a 5th item, a CSS colour sampled from the screenshot, to patch it invisibly (e.g. a baked-in mouse pointer)
      redact?: (number | string)[][] }
  // Big bold words over a blurred screenshot (or the background)
  | Base & { type: "punch"; text: string; image?: string }
  // Glowing subscriber icons connecting to the channel (count = real number to show, max 40)
  | Base & { type: "network"; heading?: string; count: number }
  // Self-drawing line chart, real data only
  | Base & Src & { type: "chart"; heading: string; points: number[]; labels?: [string, string]; unit?: string }
  // Horizontal bar comparison (2–6 bars), real data only; highlight = index of the bar to colour amber
  | Base & Src & { type: "bars"; heading: string; bars: { label: string; value: number }[]; unit?: string; highlight?: number }
  // 2–4 stat tiles that count up
  | Base & Src & { type: "stats"; heading?: string; stats: { value: number; label: string; prefix?: string; suffix?: string }[] }
  // Grid of squares, `filled` of `total` lit (e.g. 3 of 10 videos); total ≤ 100
  | Base & Src & { type: "waffle"; heading: string; total: number; filled: number; label?: string }
  // Timeline with 3–6 points revealed in order
  | Base & Src & { type: "timeline"; heading: string; points: { when: string; what: string }[]; highlight?: number }
  // Two columns, A vs B, 2–4 rows each
  | Base & Src & { type: "compare"; heading?: string; left: { title: string; items: string[] }; right: { title: string; items: string[] }; winner?: "left" | "right" }
  // Progress ring / meter, value of max
  | Base & Src & { type: "progress"; heading: string; value: number; max: number; label?: string; suffix?: string }
  // Citation card: where a fact comes from (publisher, ≤ 25-word quote or claim, date)
  | Base & { type: "source"; publisher: string; quote: string; date?: string; url?: string }
  // Before → after number change (ColdFusion style): second value in amber, change % under it
  | Base & Src & { type: "delta"; heading?: string; from: { value: number; when: string }; to: { value: number; when: string }; prefix?: string; suffix?: string; unit?: string }
  // Full-screen chapter title card (number + name); use on the first scene of each chapter
  | Base & { type: "chapter"; number: number; title: string };

type Base = {
  frames: number;
  audio?: string; // file in public/
  section?: string; // full chapter title (YouTube chapters)
  tag?: string; // short on-screen roadmap label (max 14 chars); defaults to section
  chapter?: number; // filled in by make_episode.py
  caption?: string; // narration text, shown as subtitles
  stamp?: { text: string; at?: number; pos?: [number, number] }; // verdict stamp; at = frame in scene, pos = centre px (default top-right)
  counter?: { label: string; n: number; of: number }; // "BENCHMARK 2/3" for list chapters
};

export type EpisodeData = {
  fps: number;
  music?: string;
  sfx?: { file: string; frame: number; volume: number }[]; // cues, shared by preview and tools/mix.py
  scenes: Scene[];
  // focus: [x,y,w,h] 0–1 box in `image` the arrow points at; no focus → no arrow
  thumbnail: { big: string; small: string; tag?: string; image?: string; focus?: [number, number, number, number]; srcW?: number; srcH?: number };
};
