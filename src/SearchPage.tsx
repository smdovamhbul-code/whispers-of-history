import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useGetHistoriesQuery } from "./store/apiSlice";

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("q") || "");

  const { data: histories = [], isLoading } = useGetHistoriesQuery({
    q: searchParams.get("q") || "",
  });

  function handleSearch(value: string) {
    setSearch(value);
    setSearchParams(value ? { q: value } : {});
  }

  return (
    <div className="bg-paper border border-border-vintage p-6">
      <h1 className="text-3xl font-bold mb-5">Tarixi Arxivdə Axtarış</h1>

      <input
        type="text"
        value={search}
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Məsələn: Napoleon..."
        className="w-full border border-border-vintage bg-parchment p-3 outline-none focus:border-ink"
      />

      {isLoading && <p className="mt-5">Axtarılır...</p>}

      <div className="mt-6 space-y-4">
        {histories.map((history) => (
          <Link
            key={history._id}
            to={`/history/${history._id}`}
            className="block border border-border-vintage bg-parchment p-4 hover:border-ink transition"
          >
            <h2 className="font-bold text-lg">{history.title}</h2>
            <p className="text-sm text-ink-muted mt-2">{history.summary}</p>
            <p className="text-xs text-sepia-dark mt-2">{history.period}</p>
          </Link>
        ))}
      </div>

      {!isLoading && histories.length === 0 && (
        <p className="mt-5 text-ink-muted">Nəticə tapılmadı.</p>
      )}
    </div>
  );
}