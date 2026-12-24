import { Link, useParams } from "react-router-dom";
import { useGetHistoriesQuery } from "../store/apiSlice";

export default function HistoryDetailPage() {
  const { id } = useParams();

  const {
    data: histories = [],
    isLoading,
    isError,
  } = useGetHistoriesQuery();

  const history = histories.find((item) => item._id === id);

  if (isLoading) {
    return <p>Tarixi məlumat yüklənir...</p>;
  }

  if (isError) {
    return <p>Məlumat yüklənərkən xəta baş verdi.</p>;
  }

  if (!history) {
    return <p>Tarixi məlumat tapılmadı.</p>;
  }

  return (
    <article className="bg-paper border-2 border-border-vintage p-6 shadow-sm">
      <Link to="/search" className="text-sm underline text-sepia">
        ← Axtarışa qayıt
      </Link>

      <p className="text-sm text-ink-muted mt-6">{history.period}</p>

      <h1 className="text-3xl font-bold mt-2">{history.title}</h1>

      <p className="text-lg italic text-ink-muted mt-4">
        {history.summary}
      </p>

      {history.imageUrl && (
        <img
          src={history.imageUrl}
          alt={history.title}
          className="w-full max-h-96 object-cover mt-6"
        />
      )}

      <div className="mt-6 leading-8 whitespace-pre-line">
        {history.content}
      </div>
    </article>
  );
}