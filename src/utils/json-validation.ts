import Ajv from 'ajv';
import { expect } from '@playwright/test';

const ajv = new Ajv({ allErrors: true });

export function validateJsonSchema(schema: object, actual: unknown): void {
  const validate = ajv.compile(schema);
  if (!validate(actual)) {
    throw new Error(`Response does not match schema: ${ajv.errorsText(validate.errors)}`);
  }
}

function withoutKeys(value: unknown, excludedKeys: Set<string>): unknown {
  if (Array.isArray(value)) return value.map((item) => withoutKeys(item, excludedKeys));
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([key]) => !excludedKeys.has(key))
        .map(([key, item]) => [key, withoutKeys(item, excludedKeys)]),
    );
  }
  return value;
}

export function expectJsonResponse(
  actual: unknown,
  expected: unknown,
  excludedKeys: string[] = [],
): void {
  expect(withoutKeys(actual, new Set(excludedKeys))).toEqual(
    withoutKeys(expected, new Set(excludedKeys)),
  );
}

export function validateJsonResponse(
  schema: object,
  expected: unknown,
  actual: unknown,
  excludedKeys: string[] = [],
): void {
  validateJsonSchema(schema, actual);
  expectJsonResponse(actual, expected, excludedKeys);
}
