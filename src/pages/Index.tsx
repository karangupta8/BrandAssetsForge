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
        <UploadZone onFileAccepted={handleUpload} />
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      {/* Top Bar */}
      <header className="flex items-center justify-between border-b border-border px-4 py-2">
        <div className="flex items-center gap-2">
          <Hammer className="h-4 w-4 text-primary" />
          <span className="text-sm font-bold tracking-tight text-foreground">
            BrandAssetsForge
          </span>
          <span className="ml-3 rounded bg-secondary px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
            {assetCount} assets configured
          </span>
        </div>
        <div className="flex items-center gap-2">
          <AnimatePresence mode="wait">
            {zipReady ? (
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
            ) : (
              <motion.div key="generate">
                <Button
                  onClick={handleGenerate}
                  disabled={generating}
                  className="gap-2 font-semibold"
                >
                  <Zap className="h-4 w-4" />
                  {generating ? "Generating..." : "Generate All"}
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
