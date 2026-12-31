import type { ActionConfig, HassLike } from "./types";

export function fireMoreInfo(node: HTMLElement, entityId: string): void {
  node.dispatchEvent(
    new CustomEvent("hass-more-info", {
      detail: { entityId },
      bubbles: true,
      composed: true,
    }),
  );
}

export async function handleAction(
  node: HTMLElement,
  hass: HassLike | undefined,
  action: ActionConfig | undefined,
  fallbackEntity?: string,
): Promise<void> {
  if (!hass) return;
  const cfg = action ?? { action: "more-info" as const };
  const entity = cfg.entity ?? fallbackEntity;
  switch (cfg.action) {
    case "none":
      return;
    case "toggle":
      if (entity) await hass.callService("homeassistant", "toggle", { entity_id: entity });
      return;
    case "navigate":
      if (cfg.navigation_path) {
        history.pushState(null, "", cfg.navigation_path);
        window.dispatchEvent(new CustomEvent("location-changed"));
      }
      return;
    case "call-service":
    case "perform-action": {
      const svc = cfg.perform_action ?? cfg.service;
      if (!svc) return;
      const [domain, service] = svc.split(".");
      await hass.callService(domain, service, {
        ...(cfg.target ?? {}),
        ...(cfg.data ?? {}),
        ...(entity ? { entity_id: entity } : {}),
      });
      return;
    }
    case "more-info":
    default:
      if (entity) fireMoreInfo(node, entity);
  }
}

export function bindTapHold(
  el: HTMLElement,
  onTap: () => void,
  onHold: () => void,
): () => void {
  let timer: number | undefined;
  let held = false;
  const down = () => {
    held = false;
    timer = window.setTimeout(() => {
      held = true;
      onHold();
    }, 500);
  };
  const up = () => {
    if (timer) window.clearTimeout(timer);
    if (!held) onTap();
  };
  const cancel = () => {
    if (timer) window.clearTimeout(timer);
  };
  el.addEventListener("pointerdown", down);
  el.addEventListener("pointerup", up);
  el.addEventListener("pointerleave", cancel);
  return () => {
    el.removeEventListener("pointerdown", down);
    el.removeEventListener("pointerup", up);
    el.removeEventListener("pointerleave", cancel);
  };
}
