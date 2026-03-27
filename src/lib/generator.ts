import type { AssetConfig, GeneratedAsset } from "./config";
import { generateIco } from "./ico-generator";

type ProgressCallback = (message: string, progress: number) => void;

function getBackgroundColor(bg: "transparent" | "white"): string {
  return bg === "white" ? "#ffffff" : "transparent";
}

async function svgToImage(svgContent: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const blob = new Blob([svgContent], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Failed to load SVG"));
    };
    img.src = url;
  });
}

function renderToCanvas(
  img: HTMLImageElement,
  width: number,
  height: number,
  bg: string,
  fit: "contain" | "cover" = "contain"
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  if (bg !== "transparent") {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);
  }

  const imgRatio = img.naturalWidth / img.naturalHeight;
  let drawW: number, drawH: number, drawX: number, drawY: number;

  if (fit === "contain") {
    if (imgRatio > width / height) {
      drawW = width;
      drawH = width / imgRatio;
    } else {
      drawH = height;
      drawW = height * imgRatio;
    }
    drawX = (width - drawW) / 2;
    drawY = (height - drawH) / 2;
  } else {
    drawW = width;
    drawH = height;
    drawX = 0;
    drawY = 0;
  }

  ctx.drawImage(img, drawX, drawY, drawW, drawH);
  return canvas;
}

async function canvasToBlob(canvas: HTMLCanvasElement, format: string): Promise<Blob> {
  const mimeType =
    format === "webp" ? "image/webp" : format === "avif" ? "image/avif" : "image/png";
  const quality = format === "png" ? undefined : 0.9;

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error(`Failed to create ${format} blob`));
      },
      mimeType,
      quality
    );
  });
}

async function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.readAsDataURL(blob);
  });
}

function generateSvgAtSize(
  svgContent: string,
  width: number,
  height: number
): GeneratedAsset {
  // Parse and resize the SVG by setting width/height attributes
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgContent, "image/svg+xml");
  const svgEl = doc.documentElement;

  // Preserve viewBox if it exists, otherwise set one from original dimensions
  if (!svgEl.getAttribute("viewBox")) {
    const origW = svgEl.getAttribute("width") || "100";
    const origH = svgEl.getAttribute("height") || "100";
    svgEl.setAttribute("viewBox", `0 0 ${parseFloat(origW)} ${parseFloat(origH)}`);
  }

  svgEl.setAttribute("width", String(width));
  svgEl.setAttribute("height", String(height));

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(svgEl);
  const blob = new Blob([svgString], { type: "image/svg+xml" });
  const dataUrl = URL.createObjectURL(blob);

  return {
    name: "",
    category: "",
    width,
    height,
    format: "svg",
    blob,
    dataUrl,
    size: blob.size,
  };
}

async function generateForFormats(
  canvas: HTMLCanvasElement,
  baseName: string,
  category: string,
  config: AssetConfig,
  svgContent?: string
): Promise<GeneratedAsset[]> {
  const assets: GeneratedAsset[] = [];
  const formats: string[] = [];
  if (config.formats.png) formats.push("png");
  if (config.formats.webp) formats.push("webp");
  if (config.formats.avif) formats.push("avif");

  for (const format of formats) {
    try {
      const blob = await canvasToBlob(canvas, format);
      const dataUrl = await blobToDataUrl(blob);
      assets.push({
        name: `${baseName}.${format}`,
        category,
        width: canvas.width,
        height: canvas.height,
        format,
        blob,
        dataUrl,
        size: blob.size,
      });
    } catch {
      // Format not supported by browser, skip
    }
  }

  // SVG format
  if (config.formats.svg && svgContent) {
    const svgAsset = generateSvgAtSize(svgContent, canvas.width, canvas.height);
    assets.push({
      ...svgAsset,
      name: `${baseName}.svg`,
      category,
    });
  }

  return assets;
}

async function generatePng(
  canvas: HTMLCanvasElement,
  name: string,
  category: string
): Promise<GeneratedAsset> {
  const blob = await canvasToBlob(canvas, "png");
  const dataUrl = await blobToDataUrl(blob);
  return {
    name,
    category,
    width: canvas.width,
    height: canvas.height,
    format: "png",
    blob,
    dataUrl,
    size: blob.size,
  };
}

export async function generateAssets(
  svgContent: string,
  config: AssetConfig,
  onProgress?: ProgressCallback
): Promise<GeneratedAsset[]> {
  const assets: GeneratedAsset[] = [];
  const bg = getBackgroundColor(config.background);
  let step = 0;
  const totalSteps = 10;

  const progress = (msg: string) => {
    step++;
    onProgress?.(msg, Math.min((step / totalSteps) * 100, 99));
  };

  const img = await svgToImage(svgContent);
  const ratio = img.naturalWidth / img.naturalHeight;

  // Logos
  if (config.logo.enabled) {
    progress("Generating logos...");
    for (const width of config.logo.widths) {
      const height = Math.round(width / ratio);
      const canvas = renderToCanvas(img, width, height, bg);
      const formatted = await generateForFormats(canvas, `logo_${width}x${height}`, "Logo", config, svgContent);
      assets.push(...formatted);
    }
  }

  // Favicons
  if (config.favicon.enabled) {
    progress("Generating favicons...");
    const faviconBlobs: { size: number; blob: Blob }[] = [];
    for (const size of config.favicon.sizes) {
      const canvas = renderToCanvas(img, size, size, bg);
      const asset = await generatePng(canvas, `favicon_${size}x${size}.png`, "Favicon");
      assets.push(asset);
      faviconBlobs.push({ size, blob: asset.blob });
    }

    if (config.favicon.ico && faviconBlobs.length > 0) {
      const icoBlob = await generateIco(faviconBlobs);
      const icoDataUrl = await blobToDataUrl(icoBlob);
      assets.push({
        name: "favicon.ico",
        category: "Favicon",
        width: 32,
        height: 32,
        format: "ico",
        blob: icoBlob,
        dataUrl: icoDataUrl,
        size: icoBlob.size,
      });
    }
  }

  // Square logos
  if (config.square.enabled) {
    progress("Generating square logos...");
    for (const size of config.square.sizes) {
      const canvas = renderToCanvas(img, size, size, bg);
      const formatted = await generateForFormats(canvas, `logo_square_${size}`, "Square", config, svgContent);
      assets.push(...formatted);
    }
  }

  // Open Graph
  if (config.openGraph.enabled) {
    progress("Generating OG images...");
    const { width, height } = config.openGraph;
    const canvas = renderToCanvas(img, width, height, bg === "transparent" ? "#ffffff" : bg);
    const asset = await generatePng(canvas, "og-image.png", "Social");
    assets.push(asset);
  }

  // Twitter
  if (config.twitter.enabled) {
    progress("Generating Twitter cards...");
    const { width, height } = config.twitter;
    const canvas = renderToCanvas(img, width, height, bg === "transparent" ? "#ffffff" : bg);
    const asset = await generatePng(canvas, "twitter-card.png", "Social");
    assets.push(asset);
  }

  // PWA
  if (config.pwa.enabled) {
    progress("Generating PWA icons...");
    for (const size of config.pwa.sizes) {
      const canvas = renderToCanvas(img, size, size, bg);
      const asset = await generatePng(canvas, `pwa-icon-${size}.png`, "PWA");
      assets.push(asset);
    }
  }

  // Apple Touch
  if (config.apple.enabled) {
    progress("Generating Apple touch icon...");
    const canvas = renderToCanvas(img, config.apple.size, config.apple.size, bg);
    const asset = await generatePng(canvas, "apple-touch-icon.png", "Apple");
    assets.push(asset);
  }

  // Maskable
  if (config.maskable.enabled) {
    progress("Generating maskable icons...");
    for (const size of config.maskable.sizes) {
      const padding = config.maskable.padding;
      const innerSize = Math.round(size * (1 - padding * 2));

      const innerCanvas = renderToCanvas(img, innerSize, innerSize, "transparent");
      const outerCanvas = document.createElement("canvas");
      outerCanvas.width = size;
      outerCanvas.height = size;
      const ctx = outerCanvas.getContext("2d")!;

      if (bg !== "transparent") {
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, size, size);
      }

      const offset = Math.round(size * padding);
      ctx.drawImage(innerCanvas, offset, offset);

      const asset = await generatePng(outerCanvas, `maskable-icon-${size}.png`, "Maskable");
      assets.push(asset);
    }
  }

  // Windows Tiles
  if (config.windows.enabled) {
    progress("Generating Windows tiles...");
    const tiles = config.windows.tiles;
    const tileSizes: [string, number, number][] = [
      ["small", tiles.small, tiles.small],
      ["medium", tiles.medium, tiles.medium],
      ["wide", tiles.wide[0], tiles.wide[1]],
      ["large", tiles.large, tiles.large],
    ];

    for (const [name, w, h] of tileSizes) {
      const canvas = renderToCanvas(img, w, h, bg);
      const asset = await generatePng(canvas, `mstile-${name}-${w}x${h}.png`, "Windows");
      assets.push(asset);
    }
  }

  onProgress?.("Complete!", 100);
  return assets;
}

export function countAssets(config: AssetConfig): number {
  let count = 0;
  const formatCount = [config.formats.png, config.formats.webp, config.formats.avif, config.formats.svg].filter(Boolean).length;

  if (config.logo.enabled) count += config.logo.widths.length * formatCount;
  if (config.favicon.enabled) {
    count += config.favicon.sizes.length;
    if (config.favicon.ico) count += 1;
  }
  if (config.square.enabled) count += config.square.sizes.length * formatCount;
  if (config.openGraph.enabled) count += 1;
  if (config.twitter.enabled) count += 1;
  if (config.pwa.enabled) count += config.pwa.sizes.length;
  if (config.apple.enabled) count += 1;
  if (config.maskable.enabled) count += config.maskable.sizes.length;
  if (config.windows.enabled) count += 4;

  return count;
}
