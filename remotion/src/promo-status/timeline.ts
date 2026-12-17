export const V6_FPS = 30;
export const V6_WIDTH = 1080;
export const V6_HEIGHT = 1920;
export const V6_TOTAL_FRAMES = 780; // 26.00s exact

export const V6_TRANSITIONS = {
  panToInfra: 8,
  panToWeb: 10,
  panToShop: 10,
  panToSoftware: 8,
  panToStats: 10,
  dissolveToClose: 10,
} as const;

// Sum(durations) - Sum(transitions) = 836 - 56 = 780 exact frames
export const V6_SCENES = {
  beat1Pain: {startGlobal: 0, duration: 96},
  beat2Infra: {startGlobal: 88, duration: 142},
  beat3AWeb: {startGlobal: 220, duration: 60},
  beat3BShop: {startGlobal: 270, duration: 94},
  beat4Software: {startGlobal: 356, duration: 139},
  beat5Stats247: {startGlobal: 485, duration: 139},
  beat6Closing: {startGlobal: 614, duration: 166},
} as const;
