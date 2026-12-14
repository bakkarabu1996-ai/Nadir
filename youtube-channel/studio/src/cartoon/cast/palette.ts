import "@fontsource/fredoka/500.css";
import "@fontsource/fredoka/600.css";
import "@fontsource/fredoka/700.css";

// One Power a Day: the fixed palette. Characters must always use these exact colours
// (see cartoon/CAST.md) so they read as the same people in every episode.
export const P = {
  ink: "#2B2340",
  skin: "#9A6142",
  skinShade: "#7E4C32",
  hair: "#2A1B17",
  hoodie: "#FFC845",
  hoodieShade: "#E9A91C",
  pants: "#33416B",
  shoe: "#EF5B3A",
  sole: "#F7EFE6",
  pj: "#9CC8F2",
  pjStripe: "#E4F1FD",
  cheek: "#E9877A",
  mouth: "#5A1F2B",
  tongue: "#E86A6A",
  white: "#FFFFFF",
  // Biscuit the cat
  cat: "#F2994A",
  catShade: "#D9772E",
  catLight: "#FFE6C7",
  catNose: "#E97B8B",
  // Gus the bus driver
  gusSkin: "#F0C4A0",
  gusCap: "#2F4B7C",
  gusMoustache: "#8C8C94",
  // the Dial
  dialBody: "#4B3F72",
  dialRim: "#2E2650",
  dialScreen: "#B6F2E3",
  pause: "#8E6CF0",
};

export const DISPLAY = "Fredoka, system-ui, sans-serif";

// the six powers on the Dial, clockwise from the top
export const POWERS = [
  { id: "fly", label: "FLY", color: "#5DB7F5" },
  { id: "invisible", label: "INVISIBLE", color: "#9AD8C9" },
  { id: "strength", label: "SUPER STRENGTH", color: "#F2665A" },
  { id: "animals", label: "TALK TO ANIMALS", color: "#7CCB6B" },
  { id: "pause", label: "PAUSE TIME", color: P.pause },
  { id: "shrink", label: "SHRINK", color: "#F6A93B" },
] as const;
