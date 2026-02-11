import * as THREE from 'https://unpkg.com/three@0.160.0/build/three.module.js';

export class SceneManager {
  constructor() {
    this.scene = new THREE.Scene();
    // La cámara en XR será controlada por Three.js
    this.camera = new THREE.PerspectiveCamera();
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.xr.enabled = true;
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true; // opcional
    document.body.appendChild(this.renderer.domElement);

    // Esfera que mostrará el color capturado
    this.sphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.15, 32, 32),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2, metalness: 0.1 })
    );
    this.sphere.position.set(0, 0, -0.8); // 80 cm frente a la cámara
    this.scene.add(this.sphere);

    // Iluminación
    const ambientLight = new THREE.AmbientLight(0x404060);
    this.scene.add(ambientLight);
    const mainLight = new THREE.DirectionalLight(0xffffff, 1);
    mainLight.position.set(1, 1, 1);
    this.scene.add(mainLight);
    const backLight = new THREE.DirectionalLight(0xcc99ff, 0.5);
    backLight.position.set(-1, 0, -1);
    this.scene.add(backLight);

    // Opcional: agregar un plano o rejilla para referencia espacial
    const gridHelper = new THREE.GridHelper(2, 20, 0x888888, 0x444444);
    gridHelper.position.y = -0.5;
    this.scene.add(gridHelper);

    this.session = null;
    this.updateCallback = null;
  }

  setXRSession(session) {
    this.session = session;
    // Three.js ya maneja la referencia espacial, pero podemos personalizar
    if (session) {
      console.log("Sesión XR asignada al SceneManager");
    }
  }

  setUpdateCallback(cb) {
    this.updateCallback = cb;
  }

  start() {
    this.renderer.setAnimationLoop((time, frame) => {
      if (this.updateCallback) this.updateCallback(time, frame);
      this.renderer.render(this.scene, this.camera);
    });
  }

  update(metrics, state) {
    if (!metrics) return;
    // Cambiar color de la esfera
    this.sphere.material.color.setRGB(metrics.r / 255, metrics.g / 255, metrics.b / 255);
    // Pequeño feedback visual según estado
    if (state === STATES.WARNING_LOW_CONTRAST) {
      this.sphere.material.emissive.setHex(0x333333);
    } else if (state === STATES.WARNING_HIGH_LUMINANCE) {
      this.sphere.material.emissive.setHex(0x553300);
    } else {
      this.sphere.material.emissive.setHex(0x000000);
    }
  }
}