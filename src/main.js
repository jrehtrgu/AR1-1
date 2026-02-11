import { initARSession } from './arSession.js';
import { CameraCapture } from './cameraCapture.js';
import { processColorData } from './colorProcessor.js';
import { SceneManager } from './sceneManager.js';
import { StateManager, STATES } from './stateManager.js';
import { UIController } from './uiController.js';

let cameraCapture;
let sceneManager;
let stateManager;
let uiController;

// Variables para control de tasa de análisis
const ANALYSIS_INTERVAL = 150; // ms
let lastAnalysisTime = 0;

async function init() {
  try {
    // 1. Inicializar cámara
    cameraCapture = new CameraCapture();
    await cameraCapture.init();

    // 2. Gestor de estados
    stateManager = new StateManager();

    // 3. Escena 3D
    sceneManager = new SceneManager();

    // 4. Controlador de UI (pasa sceneManager por si se necesita)
    uiController = new UIController(stateManager, sceneManager);

    // 5. Evento de inicio AR
    document.getElementById("enter-ar").addEventListener("click", async () => {
      const session = await initARSession(sceneManager.renderer);
      if (session) {
        sceneManager.setXRSession(session);
        sceneManager.start();
        stateManager.reset(); // Reiniciamos estado al iniciar AR
        console.log("AR iniciado y analizando...");
      }
    });

    // 6. Callback de actualización (se ejecuta en cada frame)
    sceneManager.setUpdateCallback((time) => {
      if (!cameraCapture.isActive) return;

      // Si está bloqueado, no analizar, pero sí mostrar última métrica
      if (stateManager.current === STATES.LOCKED) {
        return;
      }

      // Control de frecuencia de análisis
      if (time - lastAnalysisTime > ANALYSIS_INTERVAL) {
        const region = uiController.getRegion();
        const frame = cameraCapture.getFrameData(region);
        if (frame) {
          const colorMetrics = processColorData(frame);
          stateManager.evaluate(colorMetrics);
          sceneManager.update(colorMetrics, stateManager.current);
          uiController.updateMetrics(colorMetrics, stateManager.current);
        }
        lastAnalysisTime = time;
      }
    });

    // 7. Mostrar estado inicial en UI
    uiController.updateMetrics(
      { r: 128, g: 128, b: 128, hex: "#808080", hsl: { h: 0, s: 0, l: 50 }, luminance: 0.216, contrast: 1, name: "⚪ Inicial" },
      STATES.INIT
    );

  } catch (error) {
    console.error("Error en la inicialización:", error);
    alert("Error al iniciar la aplicación: " + error.message);
  }
}

init();