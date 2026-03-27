import type { AssetConfig } from "@/lib/config";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { PresetSelector } from "./PresetSelector";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ConfigPanelProps {
  config: AssetConfig;
  onChange: (config: AssetConfig) => void;
  svgPreview?: string;
  darkSvgPreview?: string;
  onUploadDark: (content: string, name: string) => void;
}

function Section({
  title,
  enabled,
  onToggle,
  children,
}: {
  title: string;
  enabled?: boolean;
  onToggle?: (v: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <Collapsible defaultOpen>
      <div className="flex items-center justify-between py-2">
        <CollapsibleTrigger className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-foreground hover:text-primary transition-colors">
          <ChevronDown className="h-3 w-3" />
          {title}
        </CollapsibleTrigger>
        {onToggle !== undefined && (
          <Switch checked={enabled} onCheckedChange={onToggle} />
        )}
      </div>
      <CollapsibleContent>
        <div className="pb-3 pl-4">{children}</div>
      </CollapsibleContent>
    </Collapsible>
  );
}

function SizeCheckboxes({
  sizes,
  enabled,
  onChange,
}: {
  sizes: number[];
  enabled: number[];
  onChange: (sizes: number[]) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {sizes.map((s) => (
        <label key={s} className="flex items-center gap-1">
          <Checkbox
            checked={enabled.includes(s)}
            onCheckedChange={(checked) => {
              if (checked) onChange([...enabled, s].sort((a, b) => a - b));
              else onChange(enabled.filter((x) => x !== s));
            }}
          />
          <span className="font-mono text-xs">{s}</span>
        </label>
      ))}
    </div>
  );
}

export function ConfigPanel({
  config,
  onChange,
  svgPreview,
}: ConfigPanelProps) {
  const update = (partial: Partial<AssetConfig>) =>
    onChange({ ...config, ...partial });

  return (
    <div className="flex h-full w-80 flex-col border-r border-border bg-card">
      {/* SVG Preview */}
      {svgPreview && (
        <div className="flex items-center justify-center border-b border-border bg-secondary/30 p-4">
          <div
            className="flex h-16 w-16 items-center justify-center overflow-hidden [&>svg]:max-h-full [&>svg]:max-w-full [&>svg]:object-contain"
            dangerouslySetInnerHTML={{ __html: svgPreview }}
          />
        </div>
      )}

      {/* Preset */}
      <div className="border-b border-border p-3">
        <PresetSelector onSelect={(c) => onChange(c)} />
      </div>

      <ScrollArea className="flex-1">
        <div className="space-y-1 p-3">
          {/* Logos */}
          <Section
            title="Logos"
            enabled={config.logo.enabled}
            onToggle={(v) => update({ logo: { ...config.logo, enabled: v } })}
          >
            <SizeCheckboxes
              sizes={[94, 187, 374, 750, 1500, 3000]}
              enabled={config.logo.widths}
              onChange={(widths) => update({ logo: { ...config.logo, widths } })}
            />
          </Section>
          <Separator />

          {/* Favicons */}
          <Section
            title="Favicons"
            enabled={config.favicon.enabled}
            onToggle={(v) => update({ favicon: { ...config.favicon, enabled: v } })}
          >
            <SizeCheckboxes
              sizes={[16, 32]}
              enabled={config.favicon.sizes}
              onChange={(sizes) => update({ favicon: { ...config.favicon, sizes } })}
            />
            <label className="mt-2 flex items-center gap-2">
              <Checkbox
                checked={config.favicon.ico}
                onCheckedChange={(v) =>
                  update({ favicon: { ...config.favicon, ico: !!v } })
                }
              />
              <span className="text-xs text-muted-foreground">Generate .ico</span>
            </label>
          </Section>
          <Separator />

          {/* Formats */}
          <Section title="Formats">
            <div className="space-y-2">
              {(["png", "webp", "avif", "svg"] as const).map((fmt) => (
                <label key={fmt} className="flex items-center gap-2">
                  <Checkbox
                    checked={config.formats[fmt]}
                    onCheckedChange={(v) =>
                      update({ formats: { ...config.formats, [fmt]: !!v } })
                    }
                  />
                  <span className="font-mono text-xs uppercase">{fmt}</span>
                </label>
              ))}
            </div>
          </Section>
          <Separator />

          {/* Open Graph */}
          <Section
            title="Open Graph"
            enabled={config.openGraph.enabled}
            onToggle={(v) => update({ openGraph: { ...config.openGraph, enabled: v } })}
          >
            <p className="font-mono text-xs text-muted-foreground">
              {config.openGraph.width}×{config.openGraph.height}
            </p>
          </Section>
          <Separator />

          {/* Twitter */}
          <Section
            title="Twitter Card"
            enabled={config.twitter.enabled}
            onToggle={(v) => update({ twitter: { ...config.twitter, enabled: v } })}
          >
            <p className="font-mono text-xs text-muted-foreground">
              {config.twitter.width}×{config.twitter.height}
            </p>
          </Section>
          <Separator />

          {/* PWA */}
          <Section
            title="PWA Icons"
            enabled={config.pwa.enabled}
            onToggle={(v) => update({ pwa: { ...config.pwa, enabled: v } })}
          >
            <SizeCheckboxes
              sizes={[192, 256, 384, 512]}
              enabled={config.pwa.sizes}
              onChange={(sizes) => update({ pwa: { ...config.pwa, sizes } })}
            />
          </Section>
          <Separator />

          {/* Apple */}
          <Section
            title="Apple Touch"
            enabled={config.apple.enabled}
            onToggle={(v) => update({ apple: { ...config.apple, enabled: v } })}
          >
            <p className="font-mono text-xs text-muted-foreground">
              {config.apple.size}×{config.apple.size}
            </p>
          </Section>
          <Separator />

          {/* Maskable */}
          <Section
            title="Maskable"
            enabled={config.maskable.enabled}
            onToggle={(v) => update({ maskable: { ...config.maskable, enabled: v } })}
          >
            <SizeCheckboxes
              sizes={[192, 512]}
              enabled={config.maskable.sizes}
              onChange={(sizes) => update({ maskable: { ...config.maskable, sizes } })}
            />
            <div className="mt-3">
              <Label className="text-xs text-muted-foreground">
                Padding: {Math.round(config.maskable.padding * 100)}%
              </Label>
              <Slider
                value={[config.maskable.padding * 100]}
                min={0}
                max={40}
                step={5}
                onValueChange={([v]) =>
                  update({ maskable: { ...config.maskable, padding: v / 100 } })
                }
                className="mt-1"
              />
            </div>
          </Section>
          <Separator />

          {/* Windows */}
          <Section
            title="Windows Tiles"
            enabled={config.windows.enabled}
            onToggle={(v) => update({ windows: { ...config.windows, enabled: v } })}
          >
            <p className="font-mono text-xs text-muted-foreground">
              71, 150, 310, 310×150
            </p>
          </Section>
          <Separator />

          {/* Square */}
          <Section
            title="Square Logos"
            enabled={config.square.enabled}
            onToggle={(v) => update({ square: { ...config.square, enabled: v } })}
          >
            <SizeCheckboxes
              sizes={[128, 256, 512]}
              enabled={config.square.sizes}
              onChange={(sizes) => update({ square: { ...config.square, sizes } })}
            />
          </Section>
          <Separator />

          {/* Background */}
          <Section title="Background">
            <div className="flex gap-3">
              {(["transparent", "white"] as const).map((bg) => (
                <label key={bg} className="flex items-center gap-1.5">
                  <input
                    type="radio"
                    name="background"
                    checked={config.background === bg}
                    onChange={() => update({ background: bg })}
                    className="accent-primary"
                  />
                  <span className="text-xs capitalize">{bg}</span>
                </label>
              ))}
            </div>
          </Section>
          <Separator />

          {/* Trim */}
          <div className="flex items-center justify-between py-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Trim Whitespace</span>
            <Switch
              checked={config.trimWhitespace}
              onCheckedChange={(v) => update({ trimWhitespace: v })}
            />
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
