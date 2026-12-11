import type { APIRequestContext, APIResponse, Page } from '@playwright/test';
import { pwApi } from 'pw-api-plugin';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };
type RequestOptions = {
  headers?: Record<string, string>;
  data?: JsonValue;
  form?: Record<string, string>;
};

async function requestWithRetry(
  request: APIRequestContext,
  page: Page | undefined,
  method: HttpMethod,
  endpoint: string,
  options: RequestOptions = {},
  retries = 3,
): Promise<APIResponse> {
  let response!: APIResponse;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    const requestOptions = { ...options, failOnStatusCode: false };
    const pluginContext = { request, page };
    switch (method) {
      case 'GET':
        response = await pwApi.get(pluginContext, endpoint, requestOptions);
        break;
      case 'POST':
        response = await pwApi.post(pluginContext, endpoint, requestOptions);
        break;
      case 'PUT':
        response = await pwApi.put(pluginContext, endpoint, requestOptions);
        break;
      case 'PATCH':
        response = await pwApi.patch(pluginContext, endpoint, requestOptions);
        break;
      case 'DELETE':
        response = await pwApi.delete(pluginContext, endpoint, requestOptions);
        break;
    }
    if (![502, 504].includes(response.status()) || attempt === retries) return response;
  }
  return response;
}

export const http = {
  get: (
    request: APIRequestContext,
    endpoint: string,
    headers?: RequestOptions['headers'],
    page?: Page,
  ) => requestWithRetry(request, page, 'GET', endpoint, { headers }),
  post: (
    request: APIRequestContext,
    endpoint: string,
    data: JsonValue,
    headers?: RequestOptions['headers'],
    page?: Page,
  ) => requestWithRetry(request, page, 'POST', endpoint, { data, headers }),
  postForm: (
    request: APIRequestContext,
    endpoint: string,
    form: Record<string, string>,
    headers?: RequestOptions['headers'],
    page?: Page,
  ) => requestWithRetry(request, page, 'POST', endpoint, { form, headers }),
  put: (
    request: APIRequestContext,
    endpoint: string,
    data: JsonValue,
    headers?: RequestOptions['headers'],
    page?: Page,
  ) => requestWithRetry(request, page, 'PUT', endpoint, { data, headers }),
  patch: (
    request: APIRequestContext,
    endpoint: string,
    data: JsonValue,
    headers?: RequestOptions['headers'],
    page?: Page,
  ) => requestWithRetry(request, page, 'PATCH', endpoint, { data, headers }),
  delete: (
    request: APIRequestContext,
    endpoint: string,
    data?: JsonValue,
    headers?: RequestOptions['headers'],
    page?: Page,
  ) => requestWithRetry(request, page, 'DELETE', endpoint, { data, headers }),
};
