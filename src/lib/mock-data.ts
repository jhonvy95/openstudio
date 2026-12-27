// Static catalogue for the studio. Gradients stand in for preset footage.

export type Preset = {
  id: string;
  name: string;
  gradient: string;
  /** Camera and style direction appended to the prompt. General adds none. */
  direction?: string;
};

export const presets: Preset[] = [
  { id: "general", name: "General", gradient: "linear-gradient(180deg, #4A5A6A 0%, #2A3038 55%, #101214 100%)" },
  { id: "dolly-zoom", name: "Dolly zoom", gradient: "linear-gradient(180deg, #E8B4A0 0%, #8A4A50 55%, #1A1014 100%)", direction: "dolly zoom, the camera tracks in while the lens zooms out so the background stretches behind the subject." },
  { id: "neon-city", name: "Neon city", gradient: "linear-gradient(180deg, #3A1A5A 0%, #C03A7A 55%, #1A0A1A 100%)", direction: "night-time city lit by saturated neon signs, wet reflective streets, slow gliding camera." },
  { id: "crash-zoom", name: "Crash zoom", gradient: "linear-gradient(180deg, #C8D4E0 0%, #6A7A8A 55%, #14181C 100%)", direction: "sudden fast crash zoom into the subject, ending in a tight close-up." },
  { id: "fpv-drone", name: "FPV drone", gradient: "linear-gradient(180deg, #A8D4E8 0%, #E8D49A 55%, #2A2418 100%)", direction: "continuous FPV drone flight, fast and low with banking turns and smooth momentum." },
  { id: "in-the-dark", name: "In the dark", gradient: "linear-gradient(180deg, #2A2A30 0%, #1A1A1E 55%, #0A0A0C 100%)", direction: "near-darkness with a single motivated light source, deep shadows, slow push-in." },
  { id: "bullet-time", name: "Bullet time", gradient: "linear-gradient(180deg, #1A5A3A 0%, #3AA06A 50%, #0A1A12 100%)", direction: "bullet time, the action freezes in extreme slow motion while the camera arcs around the subject." },
  { id: "360-orbit", name: "360 orbit", gradient: "linear-gradient(180deg, #F0A03A 0%, #E0502A 55%, #2A0E08 100%)", direction: "smooth full 360-degree orbit around the subject at a constant distance." },
  { id: "glitch-reveal", name: "Glitch reveal", gradient: "linear-gradient(180deg, #B0B8C0 0%, #50586A 55%, #101216 100%)", direction: "digital glitch distortion that breaks apart to reveal the subject." },
  { id: "handheld", name: "Handheld", gradient: "linear-gradient(180deg, #5A3A9A 0%, #9A7AD0 50%, #14101E 100%)", direction: "handheld documentary camera with natural shake and small reframing moves." },
  { id: "desert-drift", name: "Desert drift", gradient: "linear-gradient(180deg, #E8C898 0%, #A07848 55%, #1C140C 100%)", direction: "wide desert landscape, warm dust in the air, low lateral tracking shot." },
  { id: "rave-strobe", name: "Rave strobe", gradient: "linear-gradient(180deg, #3A1A5A 0%, #C03A7A 55%, #1A0A1A 100%)", direction: "dark rave lit by pulsing magenta and violet light, energetic moving camera." },
  { id: "crane-up", name: "Crane up", gradient: "linear-gradient(180deg, #A8D4E8 0%, #E8D49A 55%, #2A2418 100%)", direction: "crane shot that starts low and rises steadily to reveal the whole scene." },
  { id: "through-the-trees", name: "Through the trees", gradient: "linear-gradient(180deg, #1A5A3A 0%, #3AA06A 50%, #0A1A12 100%)", direction: "camera glides forward between trees, foreground foliage passing close to the lens." },
  { id: "sunset-push", name: "Sunset push", gradient: "linear-gradient(180deg, #F0A03A 0%, #E0502A 55%, #2A0E08 100%)", direction: "golden-hour backlight, slow push-in towards the subject with soft lens flare." },
];

export const trendingPresetIds = [
  "dolly-zoom",
  "neon-city",
  "fpv-drone",
  "bullet-time",
  "360-orbit",
  "handheld",
];

export const featured = [
  {
    title: "Seedance 2.5 is here",
    description: "Cinematic video up to 4K with native audio, from a single prompt",
    gradient: "linear-gradient(135deg, #1E2A78 0%, #6A3FA0 45%, #FF5B7A 100%)",
    cta: "Try now",
    href: "/video",
  },
  {
    title: "Start and end frames",
    description: "Pin the first and last shot, and let the model direct what happens between",
    gradient: "linear-gradient(180deg, #F4C38A 0%, #E07A3A 45%, #4A1E2E 100%)",
    href: "/video",
  },
  {
    title: "250+ camera presets",
    description: "Dolly zooms, FPV drones and bullet time, applied in one click",
    gradient: "linear-gradient(180deg, #CFEFE6 0%, #4FA3A0 50%, #0E2A33 100%)",
    href: "/video/presets",
  },
];

export function getPreset(id: string) {
  return presets.find((preset) => preset.id === id);
}
