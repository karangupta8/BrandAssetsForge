import { motion } from "framer-motion";
import type { GeneratedAsset } from "@/lib/config";
import { AssetCard } from "./AssetCard";

interface AssetGridProps {
  assets: GeneratedAsset[];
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
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              {category}
              <span className="ml-2 font-mono text-xs font-normal">
                ({categoryAssets.length})
              </span>
            </h3>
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
