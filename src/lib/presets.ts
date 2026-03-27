import { AssetConfig, defaultConfig } from "./config";

export interface Preset {
  name: string;
  description: string;
  config: AssetConfig;
}

export const presets: Preset[] = [
  {
    name: "Full Suite",
    description: "Everything enabled — logos, favicons, social, PWA, Windows tiles",
    config: { ...defaultConfig },
  },
  {
    name: "Web Essentials",
    description: "Logos, favicons, and OG images",
    config: {
      ...defaultConfig,
      pwa: { ...defaultConfig.pwa, enabled: false },
      maskable: { ...defaultConfig.maskable, enabled: false },
      windows: { ...defaultConfig.windows, enabled: false },
      apple: { ...defaultConfig.apple, enabled: false },
      square: { ...defaultConfig.square, enabled: false },
    },
  },
  {
    name: "PWA Kit",
    description: "PWA icons, maskable, apple touch, and manifest",
    config: {
      ...defaultConfig,
      logo: { ...defaultConfig.logo, enabled: false },
      openGraph: { ...defaultConfig.openGraph, enabled: false },
      twitter: { ...defaultConfig.twitter, enabled: false },
      windows: { ...defaultConfig.windows, enabled: false },
    },
  },
  {
    name: "Minimal",
    description: "Just logos and favicons in PNG",
    config: {
      ...defaultConfig,
      formats: { png: true, webp: false, avif: false, svg: false },
      openGraph: { ...defaultConfig.openGraph, enabled: false },
      twitter: { ...defaultConfig.twitter, enabled: false },
      pwa: { ...defaultConfig.pwa, enabled: false },
      apple: { ...defaultConfig.apple, enabled: false },
      maskable: { ...defaultConfig.maskable, enabled: false },
      windows: { ...defaultConfig.windows, enabled: false },
      square: { ...defaultConfig.square, enabled: false },
    },
  },
];
