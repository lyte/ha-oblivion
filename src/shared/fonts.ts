const FONT_ID = "oblivion-fonts";

function fontUrl(file: string): string {
  try {
    const href = import.meta.url;
    if (href.includes("/src/") || href.includes("@fs") || href.includes("/preview")) {
      return `/${file}`;
    }
    return new URL(`./fonts/${file}`, href).href;
  } catch {
    return `/local/community/ha-oblivion/fonts/${file}`;
  }
}

export function loadOblivionFonts(): void {
  if (typeof document === "undefined") return;
  if (document.getElementById(FONT_ID)) return;
  const faces = [
    ["Space Grotesk", "SpaceGrotesk-Regular.woff2", "400"],
    ["Space Grotesk", "SpaceGrotesk-Medium.woff2", "500"],
    ["Space Grotesk", "SpaceGrotesk-SemiBold.woff2", "600"],
    ["Space Grotesk", "SpaceGrotesk-Bold.woff2", "700"],
    ["JetBrains Mono", "JetBrainsMono-Regular.woff2", "400"],
    ["JetBrains Mono", "JetBrainsMono-Medium.woff2", "500"],
    ["JetBrains Mono", "JetBrainsMono-Bold.woff2", "700"],
  ];
  const css = faces
    .map(
      ([family, file, weight]) => `@font-face{font-family:'${family}';src:url('${fontUrl(file)}') format('woff2');font-weight:${weight};font-style:normal;font-display:swap;}`,
    )
    .join("");
  const style = document.createElement("style");
  style.id = FONT_ID;
  style.textContent = css;
  document.head.appendChild(style);
}
