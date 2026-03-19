

# BrandAssetsForge — Full Pipeline MVP

## Overview
A browser-based SVG-to-asset-bundle tool with an industrial "digital workbench" aesthetic. Users upload an SVG, configure outputs via visual toggles, preview generated assets in a grid, and download a ZIP — all client-side with no backend.

## Design System
- **Colors**: Orange `#F97316` (primary CTA), Cool Slate `#F8FAFC` (bg), Deep Slate `#0F172A` (text), Sky Blue `#38BDF8` (technical accents), `#E2E8F0` (borders)
- **Fonts**: Inter (UI), JetBrains Mono (dimensions, file sizes, format tags)
- **Style**: Sharp corners (≤6px radius), thin borders, no heavy shadows. Industrial, utilitarian.

## Pages & Layout

### 1. Empty State (Landing)
- Full-screen dashed-border drag-and-drop zone centered on screen
- "Upload SVG" button (orange) + drag-and-drop support via `react-dropzone`
- Minimal branding: "BrandAssetsForge" wordmark top-left
- Optional: upload a second SVG for dark variant

### 2. Workbench (Post-Upload)
**Split layout:**

**Left Sidebar (30%) — Config Panel**
- SVG preview thumbnail at top
- Grouped toggle sections with collapsible headers:
  - **Logos**: size checkboxes (94–3000px)
  - **Favicons**: 16px, 32px toggles + ICO generation
  - **Formats**: PNG / WebP / AVIF toggles
  - **Open Graph**: toggle + dimensions display
  - **Twitter Card**: toggle + dimensions display
  - **PWA Icons**: toggle + size selection (192, 256, 384, 512)
  - **Apple Touch Icon**: toggle (180px)
  - **Maskable Icons**: toggle + padding slider
  - **Windows Tiles**: toggle + size presets
  - **Square Logos**: toggle + size selection
  - **SVG Optimization**: toggle
  - **Trim Whitespace**: toggle
  - **Background**: transparent / white selector
- Presets dropdown: "Full Suite", "Web Essentials", "PWA Kit", "Minimal"

**Main Stage (70%) — Asset Preview Grid**
- Responsive grid of "Asset Cards"
- Each card shows: canvas-rendered preview, format badge (PNG/WebP/AVIF), dimensions in JetBrains Mono
- Cards grouped by category (Logos, Favicons, Social, PWA, etc.)
- Cards appear with a quick shuffle animation on generate

**Top Bar**
- Thin orange progress bar during generation
- Status text in JetBrains Mono: "Optimizing SVG...", "Generating favicons...", etc.
- "Generate All" orange CTA button → "Download ZIP" with scale-up animation on completion

## Processing Engine (All Client-Side)
- **SVG Optimization**: `svgo` browser build
- **Rasterization & Resizing**: OffscreenCanvas / Canvas API — draw SVG at target dimensions
- **Format Export**: `canvas.toBlob()` for PNG and WebP; AVIF where browser supports it (fallback to WebP)
- **Compositing**: Canvas for OG/Twitter cards (logo centered on background), maskable icons (padded)
- **ICO Generation**: Bundle 16+32px PNGs into ICO format via a small utility
- **ZIP**: `JSZip` to bundle all buffers → trigger download
- **Manifest**: Generate `manifest.json` and `metadata.json` as JSON blobs in the ZIP

## Key UX Details
- Drag-and-drop with visual feedback (border glow orange on drag-over)
- Real-time progress with descriptive status messages (never a bare spinner)
- Asset count summary before generation: "Ready to generate 47 assets"
- File size shown on each asset card after generation
- "Download ZIP" button animates in with a satisfying scale-up
- Dark variant: optional second SVG upload slot; if not provided, only "light" variant generated

## File Structure
- `src/pages/Index.tsx` — main page with upload → workbench flow
- `src/components/UploadZone.tsx` — drag-and-drop empty state
- `src/components/ConfigPanel.tsx` — left sidebar with toggle groups
- `src/components/AssetGrid.tsx` — main stage asset card grid
- `src/components/AssetCard.tsx` — individual asset preview card
- `src/components/ProgressBar.tsx` — top progress bar
- `src/components/PresetSelector.tsx` — preset dropdown
- `src/lib/generator.ts` — core asset generation engine (Canvas-based)
- `src/lib/svg-optimizer.ts` — SVGO browser wrapper
- `src/lib/ico-generator.ts` — ICO file format builder
- `src/lib/zip-builder.ts` — JSZip wrapper
- `src/lib/config.ts` — default config + types
- `src/lib/presets.ts` — preset configurations

