import { motion } from "framer-motion";
import { Download } from "lucide-react";
import JSZip from "jszip";
import type { GeneratedAsset } from "@/lib/config";
import { AssetCard } from "./AssetCard";
import { Button } from "@/components/ui/button";

interface AssetGridProps {
  assets: GeneratedAsset[];
}

async function downloadGroup(categoryAssets: GeneratedAsset[], category: string) {
  if (categoryAssets.length === 1) {
    const a = categoryAssets[0];
    const url = URL.createObjectURL(a.blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = a.name;
    link.click();
    URL.revokeObjectURL(url);
    return;
  }

  const zip = new JSZip();
  for (const asset of categoryAssets) {
    zip.file(asset.name, asset.blob);
  }
  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${category.toLowerCase()}-assets.zip`;
  link.click();
  URL.revokeObjectURL(url);
}

export function AssetGrid({ assets }: AssetGridProps) {
  const categories = [...new Set(assets.map((a) => a.category))];

  if (assets.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center p-12">
        <div className="text-center">
          <p className="text-lg font-medium text-muted-foreground">No assets generated yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Configure your settings and hit Generate
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6">
      {categories.map((category) => {
        const categoryAssets = assets.filter((a) => a.category === category);
        return (
          <div key={category} className="mb-8">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                {category}
                <span className="ml-2 font-mono text-xs font-normal">
                  ({categoryAssets.length})
                </span>
              </h3>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
                onClick={() => downloadGroup(categoryAssets, category)}
              >
                <Download className="h-3 w-3" />
                Download {category}
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {categoryAssets.map((asset, i) => (
                <motion.div
                  key={asset.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.02 }}
                >
                  <AssetCard asset={asset} />
                </motion.div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
