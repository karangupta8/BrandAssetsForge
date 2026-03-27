import { Download } from "lucide-react";
import type { GeneratedAsset } from "@/lib/config";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface AssetCardProps {
  asset: GeneratedAsset;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function downloadAsset(asset: GeneratedAsset) {
  const url = URL.createObjectURL(asset.blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = asset.name;
  a.click();
  URL.revokeObjectURL(url);
}

export function AssetCard({ asset }: AssetCardProps) {
  const formatColor =
    asset.format === "png"
      ? "default"
      : asset.format === "webp"
        ? "secondary"
        : asset.format === "svg"
          ? "destructive"
          : "outline";

  return (
    <div className="group flex flex-col overflow-hidden rounded border border-border bg-card transition-colors hover:border-primary/30">
      <div className="relative flex aspect-square items-center justify-center bg-secondary/50 p-4">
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
        <Button
          size="icon"
          variant="secondary"
          className="absolute right-1.5 top-1.5 h-7 w-7 opacity-0 transition-opacity group-hover:opacity-100"
          onClick={() => downloadAsset(asset)}
          title="Download file"
        >
          <Download className="h-3.5 w-3.5" />
        </Button>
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
