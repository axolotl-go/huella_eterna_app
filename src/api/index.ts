/**
 * Generic HTTP fetcher that targets the backend API.
 * Always sends credentials (cookies) so the server gets the JWT on every request.
 */
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function Fetcher<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const res = await fetch(API_URL + endpoint, {
    credentials: "include",
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
  });

  if (!res.ok) {
    let message = `API Error ${res.status}`;
    try {
      const body = await res.json();
      message = body?.message ?? body?.error ?? message;
    } catch {
      message = res.statusText;
    }
    throw new Error(message);
  }

  // Handle 204 No Content (e.g., logout)
  if (res.status === 204) return undefined as T;

  return res.json();
}
