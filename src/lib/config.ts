export interface AssetConfig {
  logo: {
    enabled: boolean;
    widths: number[];
  };
  favicon: {
    enabled: boolean;
    sizes: number[];
    ico: boolean;
  };
  formats: {
    png: boolean;
    webp: boolean;
    avif: boolean;
    svg: boolean;
  };
  openGraph: {
    enabled: boolean;
    width: number;
    height: number;
  };
  twitter: {
    enabled: boolean;
    width: number;
    height: number;
  };
  pwa: {
    enabled: boolean;
    sizes: number[];
  };
  apple: {
    enabled: boolean;
    size: number;
  };
  maskable: {
    enabled: boolean;
    sizes: number[];
    padding: number;
  };
  windows: {
    enabled: boolean;
    tiles: {
      small: number;
      medium: number;
      wide: [number, number];
      large: number;
    };
  };
  square: {
    enabled: boolean;
    sizes: number[];
  };
  svgOptimize: boolean;
  trimWhitespace: boolean;
  background: "transparent" | "white";
}

export interface GeneratedAsset {
  name: string;
  category: string;
  width: number;
  height: number;
  format: string;
  blob: Blob;
  dataUrl: string;
  size: number;
}

export const defaultConfig: AssetConfig = {
  logo: {
    enabled: true,
    widths: [94, 187, 374, 750, 1500, 3000],
  },
  favicon: {
    enabled: true,
    sizes: [16, 32],
    ico: true,
  },
  formats: {
    png: true,
    webp: true,
    avif: false,
    svg: false,
  },
  openGraph: {
    enabled: true,
    width: 1200,
    height: 630,
  },
  twitter: {
    enabled: true,
    width: 1200,
    height: 600,
  },
  pwa: {
    enabled: true,
    sizes: [192, 256, 384, 512],
  },
  apple: {
    enabled: true,
    size: 180,
  },
  maskable: {
    enabled: true,
    sizes: [192, 512],
    padding: 0.2,
  },
  windows: {
    enabled: true,
    tiles: {
      small: 71,
      medium: 150,
      wide: [310, 150],
      large: 310,
    },
  },
  square: {
    enabled: true,
    sizes: [128, 256, 512],
  },
  svgOptimize: true,
  trimWhitespace: false,
  background: "transparent",
};
