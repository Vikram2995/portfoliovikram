/** API record -> strings and booleans the inputs can hold. */
export function toForm(fields, record = {}) {
  return Object.fromEntries(
    fields.map(({ name, type }) => {
      const value = record[name];
      if (type === "switch") return [name, Boolean(value)];
      if (type === "list") return [name, (value ?? []).join("\n")];
      return [name, value == null ? "" : String(value)];
    }),
  );
}

/** Input values -> API body. */
export function fromForm(fields, form) {
  return Object.fromEntries(
    fields.map(({ name, type }) => {
      const value = form[name];
      if (type === "list") return [name, value.split("\n").map((line) => line.trim()).filter(Boolean)];
      if (type === "number") return [name, value === "" ? null : Number(value)];
      return [name, value];
    }),
  );
}
