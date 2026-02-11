import { STATES } from './stateManager.js';

export class UIController {
  constructor(stateManager, sceneManager) {
    this.stateManager = stateManager;
    this.sceneManager = sceneManager;

    // Botón de captura: congela y muestra el color actual
    document.getElementById("capture-btn").addEventListener("click", () => {
      this.stateManager.lock();
      document.getElementById("freeze-btn").textContent = "▶️ Reanudar";
    });

    // Botón congelar / reanudar
    const freezeBtn = document.getElementById("freeze-btn");
    freezeBtn.addEventListener("click", () => {
      if (this.stateManager.current === STATES.LOCKED) {
        this.stateManager.unlock();
        freezeBtn.textContent = "❄️ Congelar";
      } else {
        this.stateManager.lock();
        freezeBtn.textContent = "▶️ Reanudar";
      }
    });
  }

  // Obtener región seleccionada
  getRegion() {
    return document.getElementById("region-select").value;
  }

  // Actualizar toda la interfaz con métricas y estado
  updateMetrics(metrics, state) {
    if (!metrics) return;

    // Vista previa del color
    const preview = document.getElementById("color-preview");
    preview.style.backgroundColor = `rgb(${metrics.r}, ${metrics.g}, ${metrics.b})`;

    // Textos
    document.getElementById("rgb-value").textContent = `${metrics.r}, ${metrics.g}, ${metrics.b}`;
    document.getElementById("hex-value").textContent = metrics.hex;
    document.getElementById("hsl-value").textContent = `${metrics.hsl.h}° ${metrics.hsl.s}% ${metrics.hsl.l}%`;
    document.getElementById("luminance-value").textContent = metrics.luminance;
    document.getElementById("contrast-value").textContent = metrics.contrast;
    document.getElementById("state-value").textContent = `${state} ${metrics.name}`;
  }
}