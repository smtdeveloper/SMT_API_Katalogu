export type Pricing = "free" | "freemium" | "paid";
export type Auth = "none" | "apiKey" | "oauth" | "other";

export type ApiItem = {
  id: string;
  name: string;
  category: string;
  pricing: Pricing;
  auth: Auth;
  protocol: "rest" | "soap" | "graphql"  | "gRPC" | "WebSocket" | "SSE" | "OData"| "RPC" | "other";
  baseUrl: string;
  sampleEndpoint?: string;   // deneme için GET
  docs: string;
  description: string;
  notes?: string;            // kota, rate limit vs.
  exampleFetch?: string;     // kısa fetch örneği (metin)
};
