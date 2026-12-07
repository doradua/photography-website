export type Photo = {
  id: string;
  title: string;
  note: string;
  /** File inside public/, e.g. "photos/dunes.jpg". Without it, a drawn placeholder is shown. */
  src?: string;
  sky: string;
  glow: string;
  sun: [number, number];
};

export const photos: Photo[] = [
  { id: "dusk", title: "Dusk", note: "f/2.8 · 1/250 · ISO 200", sky: "#3a1c12", glow: "#e8843c", sun: [270, 150] },
  { id: "fog", title: "Fog", note: "f/8 · 1/125 · ISO 400", sky: "#23272b", glow: "#c9c3b8", sun: [120, 100] },
  { id: "neon", title: "Neon", note: "f/1.8 · 1/60 · ISO 1600", sky: "#1b1026", glow: "#d9487a", sun: [200, 130] },
  { id: "sea", title: "Sea", note: "f/11 · 1/500 · ISO 100", sky: "#0d2230", glow: "#5fb6c4", sun: [90, 170] },
  { id: "field", title: "Field", note: "f/4 · 1/320 · ISO 100", sky: "#1f2410", glow: "#d6b34a", sun: [300, 110] },
  { id: "night", title: "Night", note: "f/2 · 2s · ISO 800", sky: "#0b0d1c", glow: "#8d95e8", sun: [160, 80] },
];

export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/${path}`;
