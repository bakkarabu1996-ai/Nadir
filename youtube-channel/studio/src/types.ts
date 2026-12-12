export type Scene =
  | Base & { type: "title"; title: string; kicker?: string }
  | Base & { type: "statement"; text: string; highlight?: string[] }
  | Base & { type: "list"; heading: string; items: string[] }
  | Base & { type: "number"; value: number; label: string; prefix?: string; suffix?: string }
  | Base & { type: "dashboard"; channel: string; stats: { label: string; value: string }[] }
  | Base & { type: "flow"; heading?: string; steps: string[] }
  | Base & { type: "calendar"; heading: string; days: string[] }
  | Base & { type: "outro"; text: string; sub?: string }
  // Real screenshot (file in public/), slow zoom towards focus box [x, y, w, h] in 0â€“1 units
  | Base & { type: "screen"; image: string; focus?: [number, number, number, number]; label?: string; aspect?: number; clickAt?: number }
  // Big bold words over a blurred screenshot (or the background)
  | Base & { type: "punch"; text: string; image?: string }
  // Glowing subscriber icons connecting to the channel (count = real number to show, max 40)
  | Base & { type: "network"; heading?: string; count: number }
  // Self-drawing line chart, real data only
  | Base & { type: "chart"; heading: string; points: number[]; labels?: [string, string]; unit?: string };

type Base = {
  frames: number;
  audio?: string; // file in public/
  section?: string;
  caption?: string; // narration text, shown as subtitles
};

export type EpisodeData = {
  fps: number;
  music?: string;
  sfx?: { file: string; frame: number; volume: number }[]; // cues, shared by preview and tools/mix.py
  scenes: Scene[];
  thumbnail: { big: string; small: string; tag?: string; image?: string };
};
