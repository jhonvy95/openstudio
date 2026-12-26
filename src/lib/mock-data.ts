// Placeholder content for the UI-only MVP. Gradients stand in for real footage.

export type Preset = {
  id: string;
  name: string;
  gradient: string;
};

export const presets: Preset[] = [
  { id: "general", name: "General", gradient: "linear-gradient(180deg, #4A5A6A 0%, #2A3038 55%, #101214 100%)" },
  { id: "dolly-zoom", name: "Dolly zoom", gradient: "linear-gradient(180deg, #E8B4A0 0%, #8A4A50 55%, #1A1014 100%)" },
  { id: "neon-city", name: "Neon city", gradient: "linear-gradient(180deg, #3A1A5A 0%, #C03A7A 55%, #1A0A1A 100%)" },
  { id: "crash-zoom", name: "Crash zoom", gradient: "linear-gradient(180deg, #C8D4E0 0%, #6A7A8A 55%, #14181C 100%)" },
  { id: "fpv-drone", name: "FPV drone", gradient: "linear-gradient(180deg, #A8D4E8 0%, #E8D49A 55%, #2A2418 100%)" },
  { id: "in-the-dark", name: "In the dark", gradient: "linear-gradient(180deg, #2A2A30 0%, #1A1A1E 55%, #0A0A0C 100%)" },
  { id: "bullet-time", name: "Bullet time", gradient: "linear-gradient(180deg, #1A5A3A 0%, #3AA06A 50%, #0A1A12 100%)" },
  { id: "360-orbit", name: "360 orbit", gradient: "linear-gradient(180deg, #F0A03A 0%, #E0502A 55%, #2A0E08 100%)" },
  { id: "glitch-reveal", name: "Glitch reveal", gradient: "linear-gradient(180deg, #B0B8C0 0%, #50586A 55%, #101216 100%)" },
  { id: "handheld", name: "Handheld", gradient: "linear-gradient(180deg, #5A3A9A 0%, #9A7AD0 50%, #14101E 100%)" },
  { id: "desert-drift", name: "Desert drift", gradient: "linear-gradient(180deg, #E8C898 0%, #A07848 55%, #1C140C 100%)" },
  { id: "rave-strobe", name: "Rave strobe", gradient: "linear-gradient(180deg, #3A1A5A 0%, #C03A7A 55%, #1A0A1A 100%)" },
  { id: "crane-up", name: "Crane up", gradient: "linear-gradient(180deg, #A8D4E8 0%, #E8D49A 55%, #2A2418 100%)" },
  { id: "through-the-trees", name: "Through the trees", gradient: "linear-gradient(180deg, #1A5A3A 0%, #3AA06A 50%, #0A1A12 100%)" },
  { id: "sunset-push", name: "Sunset push", gradient: "linear-gradient(180deg, #F0A03A 0%, #E0502A 55%, #2A0E08 100%)" },
];

export const trendingPresetIds = [
  "dolly-zoom",
  "neon-city",
  "fpv-drone",
  "bullet-time",
  "360-orbit",
  "handheld",
];

export const videoModels = [
  { id: "aurora-2", name: "Aurora 2.0", isNew: true },
  { id: "aurora-2-turbo", name: "Aurora 2.0 Turbo", isNew: true },
  { id: "drift-1-5-fast", name: "Drift 1.5 Fast", isNew: false },
  { id: "drift-1-5", name: "Drift 1.5", isNew: false },
  { id: "lumen-pro", name: "Lumen Pro", isNew: false },
];

export const featured = [
  {
    title: "Aurora 2.0 is here",
    description: "Cinematic 1080p video with native audio, from a single prompt",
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

export type Generation = {
  id: string;
  status: "generating" | "done";
  progress?: number;
  model: string;
  preset: string;
  resolution: string;
  duration: string;
  ratio: string;
  createdAt: string;
  author: string;
  prompt: string;
  gradient: string;
};

export const generations: Generation[] = [
  {
    id: "lighthouse",
    status: "generating",
    progress: 42,
    model: "Aurora 2.0",
    preset: "General",
    resolution: "1080p",
    duration: "8.0s",
    ratio: "16:9",
    createdAt: "Just now",
    author: "you",
    prompt:
      "A lighthouse keeper climbs a spiral staircase at dusk, storm clouds rolling in over the sea. Slow push-in, warm lantern light.",
    gradient: "",
  },
  {
    id: "sailboat",
    status: "done",
    model: "Drift 1.5",
    preset: "General",
    resolution: "720p",
    duration: "7.0s",
    ratio: "16:9",
    createdAt: "Nov 26, 2026",
    author: "mayaokafor",
    prompt:
      "A lone sailboat drifts across a still bay at sunset, the sky fading from apricot to deep indigo. Slow aerial pull-back, soft haze on the horizon.",
    gradient:
      "linear-gradient(180deg, #F0B48A 0%, #D0705A 30%, #6A3A7A 65%, #1E1A3A 100%)",
  },
];

export function getPreset(id: string) {
  return presets.find((preset) => preset.id === id);
}

export function getGeneration(id: string) {
  return generations.find((generation) => generation.id === id);
}
