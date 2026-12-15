import { Moon } from "lucide-react";

export function DiagramThemeToggle({
  dark,
  onToggle,
}: {
  dark: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      aria-label="Dark diagram"
      aria-pressed={dark}
      title="Dark diagram"
      onClick={onToggle}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border bg-surface px-2 py-1 text-xs font-medium transition hover:bg-background aria-pressed:border-status-planned aria-pressed:bg-status-planned/10 aria-pressed:text-status-planned"
    >
      <Moon aria-hidden="true" size={14} />
      Dark
    </button>
  );
}
