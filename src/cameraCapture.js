export class CameraCapture {
  constructor() {
    this.video = document.createElement("video");
    this.canvas = document.createElement("canvas");
    this.ctx = this.canvas.getContext("2d", { willReadFrequently: true });
    this.canvas.width = 320;
    this.canvas.height = 240;
    this.isActive = false;
  }

  async init() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }
      });
      this.video.srcObject = stream;
      await this.video.play();
      this.isActive = true;
      console.log("📷 Cámara lista");
    } catch (error) {
      console.error("Error al acceder a la cámara:", error);
      alert("No se pudo acceder a la cámara trasera.");
    }
  }

  getFrameData(region = "center") {
    if (!this.isActive) return null;
    this.ctx.drawImage(this.video, 0, 0, 320, 240);

    let size = region === "center" ? 50 : 150;
    let x = (320 - size) / 2;
    let y = (240 - size) / 2;

    return this.ctx.getImageData(x, y, size, size);
  }
}