import { css } from "lit";

export const oblivionStyles = css`
  :host {
    display: block;
    --ob-bg: var(--oblivion-bg, var(--primary-background-color, #05090e));
    --ob-panel: var(--oblivion-panel, var(--ha-card-background, var(--card-background-color, #0a111a)));
    --ob-panel-2: var(--oblivion-panel-2, var(--secondary-background-color, #0e1723));
    --ob-ink: var(--oblivion-ink, var(--primary-text-color, #eaf3fa));
    --ob-ink-2: var(--oblivion-ink-2, var(--secondary-text-color, #93acc2));
    --ob-ink-3: var(--oblivion-ink-3, var(--disabled-text-color, #5a738a));
    --ob-cyan: var(--oblivion-cyan, var(--primary-color, #4fd1e8));
    --ob-mint: var(--oblivion-mint, var(--success-color, #5eead4));
    --ob-alert: var(--oblivion-alert, var(--error-color, #f25435));
    --ob-alert-hi: var(--oblivion-alert-hi, var(--warning-color, #ff846b));
    --ob-silver: var(--oblivion-silver, var(--disabled-color, #8399ae));
    --ob-line: var(--oblivion-line, var(--divider-color, rgba(206, 228, 246, 0.13)));
    --ob-line-strong: var(--oblivion-line-strong, rgba(206, 228, 246, 0.26));
    --ob-cyan-tint: var(--oblivion-cyan-tint, rgba(79, 209, 232, 0.16));
    --ob-mint-tint: var(--oblivion-mint-tint, rgba(94, 234, 212, 0.14));
    --ob-alert-tint: var(--oblivion-alert-tint, rgba(242, 84, 53, 0.16));
    --ob-silver-tint: var(--oblivion-silver-tint, rgba(131, 153, 174, 0.18));
    --ob-badge: var(--oblivion-badge-bg, rgba(6, 12, 20, 0.92));
    --ob-bracket: var(--oblivion-bracket-color, rgba(130, 215, 240, 0.64));
    --ob-bracket-far: var(--oblivion-bracket-far, rgba(130, 215, 240, 0.44));
    --ob-font: var(--oblivion-font, var(--ha-font-family-body, "Space Grotesk", system-ui, sans-serif));
    --ob-mono: var(--oblivion-mono, var(--ha-font-family-code, "JetBrains Mono", ui-monospace, monospace));
    color: var(--ob-ink);
    font-family: var(--ob-font);
    height: 100%;
  }
  ha-card, .panel {
    position: relative;
    display: block;
    height: 100%;
    box-sizing: border-box;
    background: var(--ob-panel);
    border: 1px solid var(--ob-line);
    border-radius: 3px;
    box-shadow: none;
    color: var(--ob-ink);
    overflow: hidden;
  }
  .panel { padding: 14px 16px; }
  .panel::before, .panel::after, ha-card::before, ha-card::after {
    content: "";
    position: absolute;
    width: 10px;
    height: 10px;
    pointer-events: none;
    z-index: 2;
  }
  .panel::before, ha-card::before {
    top: -1px; left: -1px;
    border-top: 1.5px solid var(--ob-bracket);
    border-left: 1.5px solid var(--ob-bracket);
  }
  .panel::after, ha-card::after {
    bottom: -1px; right: -1px;
    border-bottom: 1.5px solid var(--ob-bracket-far);
    border-right: 1.5px solid var(--ob-bracket-far);
  }
  .head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 10px;
  }
  .title { font-size: 13.5px; font-weight: 600; }
  .note, .mono {
    font-family: var(--ob-mono);
    font-variant-numeric: tabular-nums;
  }
  .note { font-size: 10px; color: var(--ob-ink-3); }
  .muted { color: var(--ob-ink-2); }
  .fine { color: var(--ob-ink-3); }
  .unavailable {
    padding: 18px 8px;
    color: var(--ob-silver);
    font-family: var(--ob-mono);
    font-size: 12px;
    letter-spacing: 0.06em;
  }
  button {
    font-family: var(--ob-mono);
    font-size: 10px;
    font-weight: 600;
    color: var(--ob-ink);
    border: 1px solid var(--ob-line-strong);
    background: var(--ob-panel-2);
    padding: 5px 10px;
    border-radius: 2px;
    cursor: pointer;
  }
  button:focus-visible {
    outline: 2px solid var(--ob-cyan);
    outline-offset: 2px;
  }
  :host([lite]) .glow, :host([data-lite="1"]) .glow { display: none; }
  @media (prefers-reduced-motion: reduce) {
    * { animation: none !important; transition: none !important; }
  }
`;
