import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Hammer, Download, Zap } from "lucide-react";
import { UploadZone } from "@/components/UploadZone";
import { ConfigPanel } from "@/components/ConfigPanel";
import { AssetGrid } from "@/components/AssetGrid";
import { ProgressBar } from "@/components/ProgressBar";
import { Button } from "@/components/ui/button";
import { defaultConfig, type AssetConfig, type GeneratedAsset } from "@/lib/config";
import { generateAssets, countAssets } from "@/lib/generator";
import { buildZip } from "@/lib/zip-builder";

const Index = () => {
  const [svgContent, setSvgContent] = useState<string | null>(null);
  const [darkSvgContent, setDarkSvgContent] = useState<string | null>(null);
  const [config, setConfig] = useState<AssetConfig>(defaultConfig);
  const [assets, setAssets] = useState<GeneratedAsset[]>([]);
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressMsg, setProgressMsg] = useState("");
  const [zipReady, setZipReady] = useState(false);
  const [zipBlob, setZipBlob] = useState<Blob | null>(null);

  const handleUpload = useCallback((content: string) => {
    setSvgContent(content);
    setAssets([]);
    setZipReady(false);
  }, []);

  const handleGenerate = useCallback(async () => {
    if (!svgContent) return;

    setGenerating(true);
    setProgress(0);
    setProgressMsg("Starting...");
    setAssets([]);
    setZipReady(false);

    try {
      const generated = await generateAssets(svgContent, config, (msg, pct) => {
        setProgressMsg(msg);
        setProgress(pct);
      });

      setAssets(generated);

      setProgressMsg("Building ZIP...");
      const zip = await buildZip(generated, config, svgContent);
      setZipBlob(zip);
      setZipReady(true);
      setProgressMsg("Complete!");
      setProgress(100);
    } catch (err) {
      console.error("Generation failed:", err);
      setProgressMsg("Error during generation");
    } finally {
      setGenerating(false);
    }
  }, [svgContent, config]);

  const handleDownload = useCallback(() => {
    if (!zipBlob) return;
    const url = URL.createObjectURL(zipBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "brand-assets.zip";
    a.click();
    URL.revokeObjectURL(url);
  }, [zipBlob]);

  const assetCount = countAssets(config);

  if (!svgContent) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="flex items-center gap-2 border-b border-border px-6 py-3">
          <Hammer className="h-5 w-5 text-primary" />
          <span className="text-sm font-bold tracking-tight text-foreground">
            BrandAssetsForge
          </span>
        </header>

        <div className="mx-auto max-w-4xl px-6 pt-16 pb-8">
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 text-center"
          >
            <h1 className="mb-3 text-4xl font-bold tracking-tight text-foreground">
              Every brand asset.<br />
              <span className="text-primary">One SVG upload.</span>
            </h1>
            <p className="mx-auto max-w-xl text-lg text-muted-foreground">
              Drop your SVG logo and instantly generate favicons, OG images, PWA icons,
              Apple touch icons, Windows tiles, and more — all client-side, no uploads to any server.
            </p>
          </motion.div>

          {/* Upload */}
          <UploadZone onFileAccepted={handleUpload} />

          {/* Feature grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3"
          >
            {[
              { icon: "🖼️", title: "Multi-size Logos", desc: "PNG, WebP & AVIF at every breakpoint" },
              { icon: "⭐", title: "Favicons + ICO", desc: "16px, 32px PNGs bundled into .ico" },
              { icon: "📱", title: "PWA & Maskable", desc: "Manifest-ready icons with safe-zone padding" },
              { icon: "🍎", title: "Apple Touch", desc: "180×180 touch icon, ready to ship" },
              { icon: "🪟", title: "Windows Tiles", desc: "Small, medium, wide & large tile sizes" },
              { icon: "🔗", title: "OG & Twitter Cards", desc: "Social preview images at perfect dimensions" },
            ].map((f) => (
              <div
                key={f.title}
                className="rounded border border-border bg-card p-4 transition-colors hover:border-primary/30"
              >
                <span className="mb-2 block text-2xl">{f.icon}</span>
                <h3 className="text-sm font-semibold text-foreground">{f.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </motion.div>

          <p className="mt-10 text-center text-xs text-muted-foreground">
            100% browser-based · No data leaves your machine · ZIP download with manifest.json
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      {/* Top Bar */}
      <header className="flex items-center justify-between border-b border-border px-4 py-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => { setSvgContent(null); setDarkSvgContent(null); setAssets([]); setZipReady(false); setZipBlob(null); }}
            className="flex items-center gap-2 hover:opacity-70 transition-opacity"
          >
            <Hammer className="h-4 w-4 text-primary" />
            <span className="text-sm font-bold tracking-tight text-foreground">
              BrandAssetsForge
            </span>
          </button>
          <span className="ml-3 rounded bg-secondary px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
            {assetCount} assets configured
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            onClick={handleGenerate}
            disabled={generating}
            variant={zipReady ? "secondary" : "default"}
            className="gap-2 font-semibold"
          >
            <Zap className="h-4 w-4" />
            {generating ? "Generating..." : zipReady ? "Regenerate" : "Generate All"}
          </Button>
          <AnimatePresence>
            {zipReady && (
              <motion.div
                key="download"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Button onClick={handleDownload} className="gap-2 font-semibold">
                  <Download className="h-4 w-4" />
                  Download ZIP
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <ProgressBar progress={progress} message={progressMsg} visible={generating || zipReady} />

      {/* Workbench */}
      <div className="flex flex-1 overflow-hidden">
        <ConfigPanel
          config={config}
          onChange={setConfig}
          svgPreview={svgContent}
          darkSvgPreview={darkSvgContent ?? undefined}
          onUploadDark={(content) => setDarkSvgContent(content)}
        />
        <AssetGrid assets={assets} />
      </div>
    </div>
  );
};

export default Index;
