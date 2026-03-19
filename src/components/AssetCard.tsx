import type { GeneratedAsset } from "@/lib/config";
import { Badge } from "@/components/ui/badge";

interface AssetCardProps {
  asset: GeneratedAsset;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AssetCard({ asset }: AssetCardProps) {
  const formatColor =
    asset.format === "png"
      ? "default"
      : asset.format === "webp"
        ? "secondary"
        : "outline";

  return (
    <div className="group flex flex-col overflow-hidden rounded border border-border bg-card transition-colors hover:border-primary/30">
      <div className="flex aspect-square items-center justify-center bg-secondary/50 p-4">
        {asset.format === "ico" ? (
          <div className="flex h-8 w-8 items-center justify-center rounded bg-muted font-mono text-xs text-muted-foreground">
            ICO
          </div>
        ) : (
          <img
            src={asset.dataUrl}
            alt={asset.name}
            className="max-h-full max-w-full object-contain"
            loading="lazy"
          />
        )}
      </div>
      <div className="flex flex-col gap-1 p-3">
        <div className="flex items-center justify-between">
          <Badge variant={formatColor} className="text-[10px] uppercase font-mono">
            {asset.format}
          </Badge>
          <span className="font-mono text-[10px] text-muted-foreground">
            {formatSize(asset.size)}
          </span>
        </div>
        <p className="truncate font-mono text-xs text-foreground" title={asset.name}>
          {asset.name}
        </p>
        <p className="font-mono text-[10px] text-muted-foreground">
          {asset.width}×{asset.height}
        </p>
      </div>
    </div>
  );
}
