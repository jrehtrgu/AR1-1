import {
  calculateRelativeLuminance,
  calculateContrastRatio
} from './colorUtils.js';

export function calculateAverageRGB(imageData) {
  if (!imageData) return { r: 0, g: 0, b: 0 };
  const data = imageData.data;
  let r = 0, g = 0, b = 0;
  let total = data.length / 4;

  for (let i = 0; i < data.length; i += 4) {
    r += data[i];
    g += data[i + 1];
    b += data[i + 2];
  }

  return {
    r: Math.round(r / total),
    g: Math.round(g / total),
    b: Math.round(b / total)
  };
}

export function rgbToHex(r, g, b) {
  return "#" + [r, g, b]
    .map(x => x.toString(16).padStart(2, '0'))
    .join('');
}

export function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

export function classifyColorName(r, g, b) {
  // Clasificación más detallada
  if (r > 200 && g < 100 && b < 100) return "🔴 Rojo";
  if (g > 200 && r < 100 && b < 100) return "🟢 Verde";
  if (b > 200 && r < 100 && g < 100) return "🔵 Azul";
  if (r > 200 && g > 200 && b < 100) return "🟡 Amarillo";
  if (r < 100 && g > 200 && b > 200) return "🟢🔵 Cian";
  if (r > 200 && g < 100 && b > 200) return "🟣 Magenta";
  if (r > 200 && g > 200 && b > 200) return "⚪ Blanco";
  if (r < 50 && g < 50 && b < 50) return "⚫ Negro";
  return "🎨 Mixto";
}

export function processColorData(imageData) {
  const { r, g, b } = calculateAverageRGB(imageData);
  const hex = rgbToHex(r, g, b);
  const hsl = rgbToHsl(r, g, b);
  const luminance = calculateRelativeLuminance(r, g, b);
  const contrast = calculateContrastRatio(luminance, 0); // contraste con negro

  return {
    r, g, b,
    hex,
    hsl,
    luminance: parseFloat(luminance.toFixed(3)),
    contrast: parseFloat(contrast.toFixed(2)),
    name: classifyColorName(r, g, b)
  };
}