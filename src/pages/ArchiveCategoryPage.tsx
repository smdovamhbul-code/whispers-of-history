import { Link, useParams, Navigate } from "react-router-dom";
import { useGetHistoriesQuery } from "../store/apiSlice";
const categories = {
  period: "Tarixi Dövrlər",
  figure: "Tarixi Şəxsiyyətlər",
  event: "Mühüm Hadisələr",
};
export default function ArchiveCategoryPage() {
  const { category } = useParams();
  const validCategory =
    category && category in categories
      ? (category as keyof typeof categories)
      : null;
  const { data: histories = [], isLoading, isError } =
    useGetHistoriesQuery(
      validCategory ? { category: validCategory } : undefined
    );
  if (!validCategory) return <Navigate to="/" replace />;
  return (
    <section className="bg-paper border border-border-vintage p-5">
      <div className="flex items-center justify-between border-b border-ink pb-3 mb-5">
        <h2 className="text-2xl font-bold">
          {categories[validCategory]}
        </h2>
        <Link to="/" className="text-sm underline hover:text-sepia">
          ← Ana səhifə
        </Link>
      </div>
      {isLoading && <p>Məlumatlar yüklənir...</p>}
      {isError && <p>Məlumatlar yüklənərkən xəta baş verdi.</p>}
      {!isLoading && !isError && histories.length === 0 && (
        <p className="text-ink-muted">Hələ məlumat əlavə edilməyib.</p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {histories.map((history) => (
          <Link
            key={history._id}
            to={`/history/${history._id}`}
            className="h-44 overflow-hidden flex flex-col border border-border-vintage bg-parchment p-4 hover:border-ink transition"
          >
            <h3 className="font-serif font-bold line-clamp-2">
              {history.title}
            </h3>
            <p className="text-sm text-ink-muted mt-2 line-clamp-3">
              {history.summary}
            </p>
            <span className="text-xs text-sepia-dark mt-auto pt-2 truncate">
              {history.period}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}