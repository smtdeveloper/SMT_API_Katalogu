import { useMemo, useState } from "react";
import { APIS } from "../../data/apis";
import type { ApiItem, Pricing } from "../../types/api";

// --- Helpers (badge'ler) ---
const pricingBadge = (p: ApiItem["pricing"]) =>
  "text-[11px] rounded-full px-2 py-0.5 border " +
  (p === "free"
    ? "border-emerald-200 text-emerald-700 bg-emerald-50"
    : p === "freemium"
    ? "border-amber-200 text-amber-700 bg-amber-50"
    : "border-rose-200 text-rose-700 bg-rose-50");

const protocolBadge = (proto: ApiItem["protocol"]) =>
  "text-[11px] rounded-full px-2 py-0.5 border " +
  (proto === "soap"
    ? "border-violet-200 text-violet-700 bg-violet-50"
    : "border-sky-200 text-sky-700 bg-sky-50");

// "all" dahil protocol union'u
type ProtocolFilter = "all" | ApiItem["protocol"];

// Tek yerde eşleşme mantığı
function matches(
  a: ApiItem,
  q: string,
  pricing: Pricing | "all",
  cat: string | "all",
  proto: ProtocolFilter
) {
  const okQ = q.trim()
    ? (a.name + " " + a.category + " " + a.description + " " + a.protocol)
        .toLowerCase()
        .includes(q.toLowerCase())
    : true;

  const okP = pricing === "all" ? true : a.pricing === pricing;
  const okC = cat === "all" ? true : a.category.toLowerCase() === cat.toLowerCase();
  const okProto = proto === "all" ? true : a.protocol === proto;

  return okQ && okP && okC && okProto;
}

const categories = Array.from(new Set(APIS.map((a) => a.category))).sort();

export default function ApiCatalog() {
  const [q, setQ] = useState("");
  const [pricing, setPricing] = useState<"all" | Pricing>("all");
  const [cat, setCat] = useState<"all" | string>("all");
  const [proto, setProto] = useState<ProtocolFilter>("all");
  const [active, setActive] = useState<ApiItem | null>(null);

  const list = useMemo(
    () => APIS.filter((a) => matches(a, q, pricing, cat, proto)),
    [q, pricing, cat, proto]
  );

  return (
    <section className="space-y-6">
      {/* Filtreler */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label className="text-sm font-medium">Ara</label>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="API adı, açıklama, kategori..."
            className="mt-1 w-full rounded-2xl border p-3 shadow-sm focus:outline-none"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Protocol</label>
          <select
            value={proto}
            onChange={(e) => setProto(e.target.value as ProtocolFilter)}
            className="mt-1 w-full rounded-2xl border p-3 shadow-sm"
          >
            <option value="all">Hepsi</option>
            <option value="rest">REST</option>
            <option value="soap">SOAP</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium">Fiyat</label>
          <select
            value={pricing}
            onChange={(e) =>
              setPricing(e.target.value as "all" | "free" | "freemium" | "paid")
            }
            className="mt-1 w-full rounded-2xl border p-3 shadow-sm"
          >
            <option value="all">Hepsi</option>
            <option value="free">Ücretsiz</option>
            <option value="freemium">Freemium</option>
            <option value="paid">Ücretli</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium">Kategori</label>
          <select
            value={cat}
            onChange={(e) => setCat(e.target.value)}
            className="mt-1 w-full rounded-2xl border p-3 shadow-sm"
          >
            <option value="all">Hepsi</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Liste */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((a) => (
          <article
            key={a.id}
            className="group rounded-2xl border bg-white p-4 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 ease-out ring-1 ring-transparent hover:ring-slate-200"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 grid place-items-center text-slate-700 text-sm font-semibold">
                  {a.name.slice(0, 1).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-semibold tracking-tight leading-5">{a.name}</h3>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {a.category} • auth: {a.auth}
                  </div>
                </div>
              </div>

              {/* Badges */}
              <div className="flex items-center gap-2 shrink-0">
                <span className={pricingBadge(a.pricing)}>{a.pricing}</span>
                {a.protocol && (
                  <span className={protocolBadge(a.protocol)}>
                    {a.protocol.toUpperCase()}
                  </span>
                )}
              </div>
            </div>

            {/* Body */}
            <p className="text-sm text-slate-700 mt-3 line-clamp-3">{a.description}</p>

            {/* Divider */}
            <div className="mt-4 h-px bg-slate-100" />

            {/* Actions */}
         <div className="mt-3 flex items-center gap-2 min-w-0">
  {a.sampleEndpoint && (
    <button
      className="text-sm rounded-xl px-3 py-2 bg-slate-900 text-white hover:bg-slate-800 active:scale-[.99] transition"
      onClick={() => window.open(a.baseUrl + a.sampleEndpoint, "_blank")}
      title={a.baseUrl + a.sampleEndpoint}
    >
      Örnek
    </button>
  )}

  <button className="text-sm rounded-xl px-3 py-2 border hover:bg-slate-50 active:scale-[.99] transition" onClick={() => setActive(a)}>
    Detay
  </button>

  <a href={a.docs} target="_blank" rel="noreferrer"
     className="text-sm rounded-xl px-3 py-2 border hover:bg-slate-50 active:scale-[.99] transition">
    Dokümantasyon
  </a>

  {a.sampleEndpoint && (
    <span
      className="ml-auto text-[11px] text-slate-500 hidden md:block truncate max-w-[40%]"
      title={a.sampleEndpoint}
    >
      {a.sampleEndpoint}
    </span>
  )}
</div>

          </article>
        ))}
      </div>

      {/* Detay Modalı */}
      {active && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50"
          onClick={() => setActive(null)}
        >
          <div
            className="max-w-2xl w-full rounded-2xl bg-white p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{active.name}</h3>
              <button className="text-sm" onClick={() => setActive(null)}>
                Kapat
              </button>
            </div>

            <div className="mt-2 text-sm text-slate-600">{active.description}</div>

            <div className="mt-2 text-xs text-slate-500 flex gap-2 flex-wrap">
              <span>Kat.: {active.category}</span>
              <span>• Fiyat: {active.pricing}</span>
              <span>• Auth: {active.auth}</span>
              {active.protocol && (
                <span className={protocolBadge(active.protocol)}>
                  {active.protocol.toUpperCase()}
                </span>
              )}
            </div>

            <div className="mt-4">
              <div className="text-sm font-medium">Base URL</div>
              <code className="text-xs bg-slate-100 rounded px-2 py-1">
                {active.baseUrl}
              </code>
            </div>

            {active.sampleEndpoint && (
              <div className="mt-3">
                <div className="text-sm font-medium">Örnek endpoint</div>
                <code className="text-xs bg-slate-100 rounded px-2 py-1">
                  {active.sampleEndpoint}
                </code>
              </div>
            )}

            {active.exampleFetch && (
              <div className="mt-4">
                <div className="text-sm font-medium mb-1">Örnek fetch</div>
                <pre className="text-xs bg-slate-950 text-slate-50 rounded p-3 overflow-auto">
{active.exampleFetch}
                </pre>
              </div>
            )}

            {active.notes && (
              <div className="mt-3 text-xs text-amber-700 bg-amber-50 rounded p-2">
                {active.notes}
              </div>
            )}

            <div className="mt-4">
              <a href={active.docs} target="_blank" className="text-sm underline" rel="noreferrer">
                Dokümantasyon
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
