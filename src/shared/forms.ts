export const liteField = {
  name: "lite",
  selector: { boolean: {} },
};

export const titleField = {
  name: "title",
  selector: { text: {} },
};

export function entityField(name: string, domain?: string | string[], required = false) {
  return {
    name,
    required,
    selector: { entity: domain ? { domain } : {} },
  };
}

export function entitiesField(name: string, domain?: string | string[]) {
  return {
    name,
    selector: { entity: { multiple: true, ...(domain ? { domain } : {}) } },
  };
}
