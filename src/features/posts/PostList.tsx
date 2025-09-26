import { useEffect, useRef, useState } from "react";
import { getJson } from "../../lib/http";
import type { Post } from "../../types/post";

export default function PostList() {
  const [data, setData] = useState<Post[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    abortRef.current = controller;

    async function run() {
      setLoading(true);
      setError(null);
      try {
        const posts = await getJson<Post[]>(
          "https://jsonplaceholder.typicode.com/posts",
          controller.signal
        );
        setData(posts.slice(0, 20)); // ekrana fazla yüklenmesin diye 20 gösterelim
      } catch (e: unknown) {
  if (e instanceof Error) {
    if (e.name !== "AbortError") setError(e.message);
  } else {
    setError("Bilinmeyen hata");
  }
}
}

    run();
    return () => controller.abort(); // component unmount olursa isteği iptal et
  }, []);

  return (
    <section className="space-y-4">
      <header className="flex items-center justify-between">
        <h2 className="text-xl font-semibold tracking-tight">Gönderiler</h2>  
      </header>

      {loading && (
        <div className="rounded-2xl border bg-white p-6 animate-pulse">
          <div className="h-4 w-1/3 bg-gray-200 rounded mb-2" />
          <div className="h-4 w-1/2 bg-gray-200 rounded" />
        </div>
      )}

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700">
          Hata: {error}
        </div>
      )}

      {data && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((p) => (
            <article key={p.id} className="rounded-2xl border bg-white p-4 shadow-sm">
              <div className="text-sm text-slate-500 mb-1">#{p.id} • user {p.userId}</div>
              <h3 className="font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-slate-700">{p.body}</p>
            </article>
          ))}
        </div>
      )}

      {!loading && !error && !data && (
        <div className="text-slate-500 text-sm">Henüz veri yok.</div>
      )}
    </section>
  );
}
