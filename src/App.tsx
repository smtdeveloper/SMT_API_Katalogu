import './App.css'

import ApiCatalog from "./features/catalog/ApiCatalog";


export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="h-14 border-b bg-white/70 backdrop-blur flex items-center px-6 justify-between">
        <div className="font-semibold">API Kataloğu</div>
        <nav className="text-sm text-slate-600">React + Tailwind v4</nav>
      </header>

      <main className="px-6 py-8">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Ücretsiz & Ücretli REST/SOAP API’ler</h1>
        <p className="text-lg text-slate-600 mt-2">Arama, filtre ve detayda mini kullanım rehberi.</p>

        <div className="mt-6">
          <ApiCatalog />
        </div>
      </main>
    </div>
  );

  

}

