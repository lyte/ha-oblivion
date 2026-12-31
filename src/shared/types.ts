export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_changed?: string;
  last_updated?: string;
}

export interface HassLike {
  states: Record<string, HassEntity>;
  language?: string;
  locale?: { language?: string };
  config?: { unit_system?: { temperature?: string }; time_zone?: string };
  themes?: { darkMode?: boolean };
  callService: (
    domain: string,
    service: string,
    data?: Record<string, unknown>,
  ) => Promise<unknown>;
  callWS?: <T>(msg: Record<string, unknown>) => Promise<T>;
  connection?: {
    subscribeMessage: <T>(
      callback: (msg: T) => void,
      msg: Record<string, unknown>,
    ) => Promise<() => void>;
  };
  formatEntityState?: (stateObj: HassEntity) => string;
  formatEntityName?: (stateObj: HassEntity, name?: unknown) => string;
}

export interface LovelaceCardConfig {
  type: string;
  [key: string]: unknown;
}

export interface ActionConfig {
  action: "more-info" | "toggle" | "call-service" | "navigate" | "none" | "perform-action";
  service?: string;
  perform_action?: string;
  target?: Record<string, unknown>;
  data?: Record<string, unknown>;
  navigation_path?: string;
  entity?: string;
}

export type GridOptions = {
  columns?: number | "full";
  rows?: number | "auto";
  min_columns?: number;
  max_columns?: number;
  min_rows?: number;
  max_rows?: number;
};

export function isUnavailable(state?: string): boolean {
  return !state || state === "unavailable" || state === "unknown";
}

export function numericState(entity?: HassEntity): number | null {
  if (!entity || isUnavailable(entity.state)) return null;
  const n = Number(entity.state);
  return Number.isFinite(n) ? n : null;
}

export function entityName(hass: HassLike | undefined, entityId: string, override?: string): string {
  if (override) return override;
  const st = hass?.states[entityId];
  if (st && hass?.formatEntityName) return hass.formatEntityName(st);
  if (st?.attributes.friendly_name) return String(st.attributes.friendly_name);
  return entityId.split(".")[1]?.replace(/_/g, " ") ?? entityId;
}

export function findEntity(
  hass: HassLike | undefined,
  entities: string[] | undefined,
  fallback: string[] | undefined,
  prefix: string,
  fallbackId: string,
): string {
  const pool = [...(entities ?? []), ...(fallback ?? [])];
  return pool.find((id) => id.startsWith(prefix)) ?? fallbackId;
}
