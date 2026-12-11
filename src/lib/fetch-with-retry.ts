export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'HttpError';
  }
}

async function fetchWithTimeout(
  input: RequestInfo | URL,
  init: RequestInit & { timeoutMs?: number; signal?: AbortSignal },
  attempts: number,
): Promise<Response> {
  const { timeoutMs = 15000, signal, ...rest } = init;
  let lastError: unknown;

  for (let attempt = 0; attempt < attempts; attempt += 1) {
    const controller = new AbortController();
    const timeoutId = timeoutMs ? setTimeout(() => controller.abort(), timeoutMs) : null;

    try {
      const response = await fetch(input, {
        ...rest,
        signal: signal ?? controller.signal,
      } as RequestInit);

      if (!response.ok) {
        throw new HttpError(response.status, response.statusText);
      }

      return response;
    } catch (error) {
      lastError = error;
      if (signal?.aborted || (error as Error).name === 'AbortError') {
        throw error;
      }
    } finally {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    }
  }

  throw lastError;
}

export async function fetchJsonWithRetry(
  input: RequestInfo | URL,
  signal?: AbortSignal,
  attempts = 3,
): Promise<unknown> {
  const response = await fetchWithTimeout(input, { signal }, attempts);
  return response.json();
}
