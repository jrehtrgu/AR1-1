export async function initARSession(renderer) {
  if (!navigator.xr) {
    alert("❌ WebXR no está soportado en este navegador.");
    return null;
  }

  try {
    const session = await navigator.xr.requestSession("immersive-ar", {
      requiredFeatures: ["local-floor"]
    });

    // Configurar la sesión en el renderer de Three.js
    renderer.xr.setSession(session);

    // Opcional: configurar referencia espacial (Three.js lo hace automáticamente con 'local-floor')
    console.log("✅ Sesión AR iniciada");
    return session;
  } catch (error) {
    console.error("Error al iniciar la sesión AR:", error);
    alert(`No se pudo iniciar AR: ${error.message}`);
    return null;
  }
}