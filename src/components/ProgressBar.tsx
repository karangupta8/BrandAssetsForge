import { Progress } from "@/components/ui/progress";

interface ProgressBarProps {
  progress: number;
  message: string;
  visible: boolean;
}

export function ProgressBar({ progress, message, visible }: ProgressBarProps) {
  if (!visible) return null;

  return (
    <div className="border-b border-border bg-card px-4 py-2">
      <div className="flex items-center gap-3">
        <Progress value={progress} className="h-1.5 flex-1" />
        <span className="whitespace-nowrap font-mono text-xs text-muted-foreground">
          {message}
        </span>
      </div>
    </div>
  );
}
