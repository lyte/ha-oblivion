const n = "oblivion-fonts";
function a(e) {
  try {
    const o = import.meta.url;
    return o.includes("/src/") || o.includes("@fs") || o.includes("/preview") ? `/${e}` : new URL(`./fonts/${e}`, o).href;
  } catch {
    return `/local/community/ha-oblivion/fonts/${e}`;
  }
}
function c() {
  if (typeof document > "u" || document.getElementById(n)) return;
  const o = [
    ["Space Grotesk", "SpaceGrotesk-Regular.woff2", "400"],
    ["Space Grotesk", "SpaceGrotesk-Medium.woff2", "500"],
    ["Space Grotesk", "SpaceGrotesk-SemiBold.woff2", "600"],
    ["Space Grotesk", "SpaceGrotesk-Bold.woff2", "700"],
    ["JetBrains Mono", "JetBrainsMono-Regular.woff2", "400"],
    ["JetBrains Mono", "JetBrainsMono-Medium.woff2", "500"],
    ["JetBrains Mono", "JetBrainsMono-Bold.woff2", "700"]
  ].map(
    ([r, f, s]) => `@font-face{font-family:'${r}';src:url('${a(f)}') format('woff2');font-weight:${s};font-style:normal;font-display:swap;}`
  ).join(""), t = document.createElement("style");
  t.id = n, t.textContent = o, document.head.appendChild(t);
}
c();
