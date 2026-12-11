import { expect, request, test } from '@playwright/test';
import endpoints from '../../../src/api/endpoints';
import { environment } from '../../../src/utils/environment';
import { http } from '../../../src/utils/http-client';
import { validateJsonResponse } from '../../../src/utils/json-validation';
import expectedJson from '../../fixtures/expectedResponses/comments.json';
import schemaJson from '../../fixtures/expectedSchemas/comments.json';

const expected: unknown = expectedJson;
const schema: object = schemaJson;

test('GET comments returns a successful response matching the schema and baseline', async ({ page }) => {
  const api = await request.newContext({ baseURL: environment.apiUrl });
  try {
    const response = await http.get(api, endpoints.comments, undefined, page);
    expect(response.status()).toBe(200);
    expect(response.statusText()).toBe('OK');
    validateJsonResponse(schema, expected, await response.json(), ['id']);
  } finally {
    await api.dispose();
  }
});
