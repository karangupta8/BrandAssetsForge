import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { motion } from "framer-motion";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

interface UploadZoneProps {
  onFileAccepted: (svgContent: string, fileName: string) => void;
  label?: string;
  compact?: boolean;
}

export function UploadZone({ onFileAccepted, label = "Upload SVG", compact = false }: UploadZoneProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        onFileAccepted(reader.result as string, file.name);
      };
      reader.readAsText(file);
    },
    [onFileAccepted]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/svg+xml": [".svg"] },
    multiple: false,
  });

  if (compact) {
    return (
      <div
        {...getRootProps()}
        className={`border border-dashed rounded cursor-pointer p-3 text-center transition-colors ${
          isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
        }`}
      >
        <input {...getInputProps()} />
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex min-h-screen items-center justify-center p-8"
    >
      <div
        {...getRootProps()}
        className={`relative flex w-full max-w-2xl cursor-pointer flex-col items-center justify-center rounded border-2 border-dashed p-16 transition-all ${
          isDragActive
            ? "border-primary bg-primary/5 shadow-[0_0_30px_hsl(var(--primary)/0.15)]"
            : "border-border hover:border-primary/50"
        }`}
      >
        <input {...getInputProps()} />
        <motion.div
          animate={isDragActive ? { scale: 1.1 } : { scale: 1 }}
          className="mb-6 flex h-16 w-16 items-center justify-center rounded bg-primary/10"
        >
          <Upload className="h-8 w-8 text-primary" />
        </motion.div>
        <h2 className="mb-2 text-xl font-semibold text-foreground">
          {isDragActive ? "Drop your SVG here" : "Drop your SVG logo"}
        </h2>
        <p className="mb-6 text-sm text-muted-foreground">
          or click to browse — SVG files only
        </p>
        <Button size="lg" className="font-semibold">
          {label}
        </Button>
      </div>
    </motion.div>
  );
}
