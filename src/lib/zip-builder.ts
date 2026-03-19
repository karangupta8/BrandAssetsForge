import JSZip from "jszip";
import type { GeneratedAsset, AssetConfig } from "./config";

export async function buildZip(
  assets: GeneratedAsset[],
  config: AssetConfig,
  svgContent?: string
): Promise<Blob> {
  const zip = new JSZip();

  for (const asset of assets) {
    zip.file(asset.name, asset.blob);
  }

  // manifest.json
  if (config.pwa.enabled) {
    const pwaAssets = assets.filter((a) => a.category === "PWA");
    const manifest = {
      name: "App",
      short_name: "App",
      icons: [
        ...pwaAssets.map((a) => ({
          src: a.name,
          sizes: `${a.width}x${a.height}`,
          type: `image/${a.format}`,
        })),
        ...assets
          .filter((a) => a.category === "Maskable")
          .map((a) => ({
            src: a.name,
            sizes: `${a.width}x${a.height}`,
            type: `image/${a.format}`,
            purpose: "maskable",
          })),
      ],
      display: "standalone",
      background_color: "#ffffff",
      theme_color: "#ffffff",
    };
    zip.file("manifest.json", JSON.stringify(manifest, null, 2));
  }

  // metadata.json
  const metadata = {
    generated: new Date().toISOString(),
    assetCount: assets.length,
    categories: [...new Set(assets.map((a) => a.category))],
    totalSize: assets.reduce((sum, a) => sum + a.size, 0),
  };
  zip.file("metadata.json", JSON.stringify(metadata, null, 2));

  // Include optimized SVG
  if (svgContent) {
    zip.file("logo-optimized.svg", svgContent);
  }

  return zip.generateAsync({ type: "blob" });
}
