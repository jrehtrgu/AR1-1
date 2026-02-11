export const STATES = {
  INIT: "INIT",
  ANALYZING: "🔍 Analizando",
  LOCKED: "🔒 Bloqueado",
  WARNING_LOW_CONTRAST: "⚠️ Bajo contraste",
  WARNING_HIGH_LUMINANCE: "☀️ Alta luminancia"
};

export class StateManager {
  constructor() {
    this.current = STATES.INIT;
  }

  evaluate(metrics) {
    if (!metrics) return;
    if (metrics.contrast < 1.5) {
      this.current = STATES.WARNING_LOW_CONTRAST;
    } else if (metrics.luminance > 0.8) {
      this.current = STATES.WARNING_HIGH_LUMINANCE;
    } else {
      this.current = STATES.ANALYZING;
    }
  }

  lock() {
    this.current = STATES.LOCKED;
  }

  unlock() {
    this.current = STATES.ANALYZING;
  }

  reset() {
    this.current = STATES.INIT;
  }
}