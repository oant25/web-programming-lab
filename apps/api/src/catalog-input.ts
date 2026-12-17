import { LaunchStatus } from "./generated/prisma/enums.js";

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const launchDatePattern = /^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d{1,3})?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/;

type FieldResult<T> = { value: T } | { error: string };
type FieldValidator<T> = (value: unknown) => FieldResult<T>;
type FieldValidators<T> = { [Key in keyof T]-?: FieldValidator<T[Key]> };

export class CatalogInputError extends Error {
  constructor(message: string, readonly fieldErrors?: Record<string, string>) {
    super(message);
  }
}

export function isUuid(value: unknown): value is string {
  return typeof value === "string" && uuidPattern.test(value);
}

function requiredText(maxLength: number): FieldValidator<string> {
  return (value) => {
    if (typeof value !== "string" || !value.trim()) {
      return { error: "Заполните это поле." };
    }

    const text = value.trim();
    if (text.includes("\0")) {
      return { error: "Удалите нулевой символ из текста." };
    }
    if (text.length > maxLength) {
      return { error: `Допустимо не более ${maxLength} символов.` };
    }

    return { value: text };
  };
}

function relatedId(missing: string): FieldValidator<string> {
  return (value) => (isUuid(value) ? { value } : { error: missing });
}

function launchDate(value: unknown): FieldResult<Date> {
  const invalid = { error: "Укажите корректные дату и время запуска с часовым поясом." };
  if (typeof value !== "string" || !launchDatePattern.test(value)) {
    return invalid;
  }

  const calendarDate = value.slice(0, 10);
  const midnight = new Date(`${calendarDate}T00:00:00.000Z`);
  if (!Number.isFinite(midnight.getTime()) || midnight.toISOString().slice(0, 10) !== calendarDate) {
    return invalid;
  }

  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.getUTCFullYear() >= 1 && date.getUTCFullYear() <= 9999
    ? { value: date }
    : invalid;
}

function launchStatus(value: unknown): FieldResult<LaunchStatus> {
  const status = Object.values(LaunchStatus).find((candidate) => candidate === value);
  return status ? { value: status } : { error: "Выберите статус запуска." };
}

const titleAndDescription = {
  name: requiredText(120),
  description: requiredText(3000),
};

export const launchFields = {
  ...titleAndDescription,
  launchDate,
  status: launchStatus,
  rocket: requiredText(120),
  launchSiteId: relatedId("Выберите стартовую площадку."),
  operatorId: relatedId("Выберите оператора."),
};

export const launchSiteFields = {
  ...titleAndDescription,
  location: requiredText(160),
};

export const operatorFields = {
  ...titleAndDescription,
  country: requiredText(120),
};

export function validateInput<T extends object>(body: unknown, fields: FieldValidators<T>): T;
export function validateInput<T extends object>(body: unknown, fields: FieldValidators<T>, partial: true): Partial<T>;
export function validateInput<T extends object>(
  body: unknown,
  fields: FieldValidators<T>,
  partial = false,
): Partial<T> {
  if (typeof body !== "object" || !body || Array.isArray(body)) {
    throw new CatalogInputError("Передайте объект JSON с полями записи.");
  }

  const input = body as Record<string, unknown>;
  const keys = Object.keys(input);
  if (keys.some((key) => !Object.hasOwn(fields, key))) {
    throw new CatalogInputError("В запросе есть неизвестные поля.");
  }

  if (partial && keys.length === 0) {
    throw new CatalogInputError("Передайте хотя бы одно поле для изменения.");
  }

  const data: Partial<T> = {};
  const fieldErrors: Record<string, string> = {};

  for (const key of Object.keys(fields) as (keyof T & string)[]) {
    const supplied = Object.hasOwn(input, key);
    if (partial && !supplied) {
      continue;
    }

    const result = fields[key](supplied ? input[key] : undefined);
    if ("error" in result) {
      fieldErrors[key] = result.error;
    } else {
      data[key] = result.value;
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    throw new CatalogInputError("Проверьте поля формы.", fieldErrors);
  }

  return data;
}
