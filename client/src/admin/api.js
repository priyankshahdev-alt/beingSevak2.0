export class ApiClientError extends Error {
  constructor(status, message, payload) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.payload = payload;
  }
}

export async function api(path, options = {}) {
  const { method = 'GET', body, signal } = options;

  let response;
  try {
    response = await fetch(path, {
      method,
      credentials: 'same-origin',
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    });
  } catch {
    throw new ApiClientError(
      0,
      'Cannot reach the admin API. Run `npm run dev` from the project root so the site and the API start together.',
    );
  }

  const text = await response.text();
  let data = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { error: text };
    }
  }

  if (!response.ok) {
    const isJson = (response.headers.get('content-type') || '').includes('application/json');
    let message = isJson ? data?.error : '';

    if (!message) {
      message =
        response.status === 404
          ? import.meta.env.DEV
            ? 'The admin API is not running. Start the app with `npm run dev`.'
            : 'The admin service is not available right now. Please try again shortly.'
          : `The request failed (${response.status}).`;
    }

    throw new ApiClientError(response.status, message, data);
  }

  return data ?? {};
}
