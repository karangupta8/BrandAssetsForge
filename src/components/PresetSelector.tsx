import { presets } from "@/lib/presets";
import type { AssetConfig } from "@/lib/config";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface PresetSelectorProps {
  onSelect: (config: AssetConfig) => void;
}

export function PresetSelector({ onSelect }: PresetSelectorProps) {
  return (
    <Select
      onValueChange={(value) => {
        const preset = presets.find((p) => p.name === value);
        if (preset) onSelect(preset.config);
      }}
    >
      <SelectTrigger className="w-full text-xs">
        <SelectValue placeholder="Load preset..." />
      </SelectTrigger>
      <SelectContent>
        {presets.map((preset) => (
          <SelectItem key={preset.name} value={preset.name}>
            <div>
              <span className="font-medium">{preset.name}</span>
              <span className="ml-2 text-muted-foreground text-xs">{preset.description}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
