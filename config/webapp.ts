/**
 * @file Default application configuration at startup when running as a web app.
 */

import { type ConfigOverrides } from 'config-overrides';

const overrides: ConfigOverrides = {
  buttons: {
    playbackHint: true,
    reload: false,
  },
  io: {
    localFiles: true,
  },
  modes: {
    deepLinking: true,
    validation: false,
  },
  startAutomatically: false,
  useWelcomeScreen: true,
};

export default overrides;
