// Generated from tokens.json by scripts/build.mjs. Do not edit.
/** Discothèque: its id (the data-look value), name, temper and themes. */
export const look = {
  id: 'discotheque',
  name: 'Discothèque',
  default: true,
  temper: 'lively',
  themes: [
    {
      id: 'light',
      name: 'Lights on',
    },
    {
      id: 'dark',
      name: 'Lights off',
    },
  ],
};

/** Its springs and the pen: duration in ms and a CSS easing (springs as linear()). */
export const motion = {
  pop: {
    stiffness: 420,
    damping: 32,
    duration: 433,
    easing:
      'linear(0, 0.063, 0.187, 0.334, 0.48, 0.611, 0.722, 0.811, 0.878, 0.928, 0.963, 0.986, 1.001, 1.009, 1.012, 1.013, 1.013, 1.011, 1.009, 1.007, 1.005, 1.004, 1.003, 1.002, 1.001, 1.001, 1)',
  },
  settle: {
    stiffness: 460,
    damping: 34,
    duration: 417,
    easing:
      'linear(0, 0.068, 0.201, 0.354, 0.503, 0.635, 0.743, 0.829, 0.892, 0.938, 0.969, 0.989, 1.001, 1.007, 1.01, 1.011, 1.01, 1.008, 1.007, 1.005, 1.004, 1.003, 1.002, 1.001, 1.001, 1)',
  },
  pen: {
    duration: 340,
    easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
  },
};
