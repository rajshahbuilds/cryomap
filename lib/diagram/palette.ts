// SVG presentation attributes use the same tokens as the diagram utilities.
// Defaults also cover symbols and wire previews rendered outside the canvas.
export const diagramPalette = {
  ink: "var(--color-foreground, #1a1d27)",
  muted: "var(--color-muted, #6b7280)",
  paper: "var(--color-surface, #ffffff)",
  border: "var(--color-border, #e2e4e9)",
  accent: "var(--color-status-planned, #2563eb)",
  working: "var(--color-status-working, #16a34a)",
  broken: "var(--color-status-broken, #dc2626)",
} as const;
