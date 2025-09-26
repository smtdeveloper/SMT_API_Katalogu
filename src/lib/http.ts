// Küçük, tekrar kullanılabilir GET helper
export async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal });
  if (!res.ok) {
    // 4xx/5xx
    const text = await res.text().catch(() => "");
    throw new Error(`HTTP ${res.status} ${res.statusText} ${text ? `— ${text}` : ""}`);
  }
  return res.json() as Promise<T>;
}
