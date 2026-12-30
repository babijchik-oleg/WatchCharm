export interface Watch {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  onSale?: boolean;
  isBestseller?: boolean;
  image: string;
  gallery?: string[];
  shortSpecs: string[];
  description: string;
}

export type CreateWatchInput = Omit<Watch, "id">;

export interface ValidationResult {
  valid: boolean;
  data?: CreateWatchInput;
  errors?: string[];
}

export function isSafeImagePath(image: string): boolean {
  const trimmed = image.trim();
  if (trimmed.startsWith("/")) {
    return !trimmed.startsWith("//");
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function validateWatchPayload(payload: unknown): ValidationResult {
  const errors: string[] = [];

  if (!payload || typeof payload !== "object") {
    return { valid: false, errors: ["Тело запроса должно быть объектом"] };
  }

  const raw = payload as Record<string, unknown>;

  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  if (name.length < 2 || name.length > 140) {
    errors.push("Поле name должно быть строкой от 2 до 140 символов");
  }

  const price =
    typeof raw.price === "number" && Number.isFinite(raw.price)
      ? raw.price
      : Number.NaN;
  if (!(price > 0)) {
    errors.push("Поле price должно быть положительным числом");
  }

  const image = typeof raw.image === "string" ? raw.image.trim() : "";
  if (!image || !isSafeImagePath(image)) {
    errors.push(
      "Поле image должно быть путём вида /watches/... или http(s)-ссылкой",
    );
  }

  const rawSpecs = Array.isArray(raw.shortSpecs) ? raw.shortSpecs : null;
  const shortSpecs = rawSpecs
    ? rawSpecs
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];

  if (!rawSpecs || shortSpecs.length === 0 || shortSpecs.length > 10) {
    errors.push("Поле shortSpecs должно содержать от 1 до 10 строк");
  }

  const description =
    typeof raw.description === "string" ? raw.description.trim() : "";
  if (description.length < 5 || description.length > 2000) {
    errors.push("Поле description должно быть строкой от 5 до 2000 символов");
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      name,
      price,
      image,
      shortSpecs,
      description,
    },
  };
}
