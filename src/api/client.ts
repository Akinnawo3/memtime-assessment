// @ts-ignore
const API_KEY = import.meta.env.VITE_API_KEY;

const BASE_URL = "https://interview-api.memtime-demo.deno.net/api/v1";

class ApiErrorException extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiErrorException";
  }
}

class RateLimitError extends Error {
  constructor(
    public retryAfter?: number,
    message?: string,
  ) {
    super(message || "Rate limit exceeded. Please try again later.");
    this.name = "RateLimitError";
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    if (response.status === 429) {
      console.log("rate limit error", response.statusText);
      throw new RateLimitError();
    }

    let errorMessage = `HTTP ${response.status}: ${response.statusText}`;

    try {
      const responseClone = response.clone();
      const errorData = await responseClone.json();

      if (errorData && typeof errorData === "object") {
        errorMessage = errorData.error || errorData.message || errorData.detail || JSON.stringify(errorData);
      }

      throw new ApiErrorException(response.status, errorMessage);
    } catch (jsonError) {
      throw new ApiErrorException(response.status, errorMessage);
    }
  }

  return response.json();
}
export async function apiRequest<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${BASE_URL}${endpoint}`;

  const headers = {
    Authorization: `Bearer ${API_KEY}`,
    "Content-Type": "application/json",
    ...options?.headers,
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  return handleResponse<T>(response);
}

export function buildQueryString(params: Record<string, any>): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      searchParams.append(key, String(value));
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : "";
}
