import { Link } from "react-router-dom";
import { useGetHistoriesQuery } from "../store/apiSlice";

export function HomePage() {
  const { data: histories = [], isLoading, isError } = useGetHistoriesQuery();

  const today = new Date();

  const todayEventDate = `${String(today.getMonth() + 1).padStart(2, "0")}-${String(
    today.getDate()
  ).padStart(2, "0")}`;

  const monthNames = [
    "yanvar", "fevral", "mart", "aprel",
    "may", "iyun", "iyul", "avqust",
    "sentyabr", "oktyabr", "noyabr", "dekabr"
  ];
  
  const formattedToday = `${today.getDate()} ${
    monthNames[today.getMonth()]
  } ${today.getFullYear()}`;

  const todayEvent = histories.find(
    (history) =>
      history.category === "event" && history.eventDate === todayEventDate
  );

  const featuredFigures = histories.filter(
    (history) => history.category === "figure"
  );

  const featuredPeriods = histories.filter(
    (history) => history.category === "period"
  );

  const featuredEvents = histories.filter(
    (history) => history.category === "event"
  );

  return (
    <div className="space-y-6">
      {isLoading && <p>Tarix məlumatları yüklənir...</p>}

      {isError && <p>Tarix məlumatları yüklənərkən xəta baş verdi.</p>}

      {/* Hero + Today in History bölməsi */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-paper border-2 border-border-vintage p-6 shadow-sm">
        <div className="lg:col-span-2 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border-vintage pb-6 lg:pb-0 lg:pr-6">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] text-ink-muted">
              Baş Məqalə • Tarixi Arxiv
            </span>

            <h2 className="text-3xl sm:text-5xl font-bold mt-2 leading-tight">
              Tarixin pıçıltılarını eşit...
            </h2>

            <p className="mt-4 text-ink-muted font-serif italic text-lg max-w-xl">
              Keçmişin izləri bu gün də yaşayır. Whispers of History ilə tarixi
              şəxsiyyətlər, dövlətlər və taleyüklü hadisələr arasında səyahət
              edin.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/search"
              className="bg-ink text-parchment px-5 py-2.5 text-sm font-medium hover:bg-sepia-dark transition"
            >
              Arxivdə axtarış et →
            </Link>

           
          </div>
        </div>

        {/* Today in History */}
        <aside className="bg-parchment-dark/60 border border-border-vintage p-4 flex flex-col justify-between">
          <div>
            <div className="border-b border-ink pb-2 mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider">
                Today in History
              </span>

              <span className="text-xs text-ink-muted">
                Tarixdə Bu Gün
              </span>
            </div>

            <h3 className="text-2xl font-bold text-sepia-dark">
              {formattedToday}
            </h3>

            <p className="mt-2 text-sm text-ink leading-relaxed">
              {todayEvent
                ? todayEvent.summary
                : "Bu tarix üçün hələ tarixi hadisə əlavə edilməyib."}
            </p>
          </div>

          <Link
            to={todayEvent ? `/history/${todayEvent._id}` : "/search"}
            className="mt-4 inline-block text-sm font-semibold underline hover:text-sepia"
          >
            Ətraflı oxu →
          </Link>
        </aside>
      </section>

      {/* Son əlavə olunan tarixlər */}
      <section className="bg-paper border border-border-vintage p-5">
        <h3 className="text-xl font-bold border-b border-ink pb-2 mb-4">
          Arxivə son əlavə olunanlar
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {histories.slice(0, 4).map((history) => (
            <Link
              key={history._id}
              to={`/history/${history._id}`}
              className="h-40 overflow-hidden flex flex-col border border-border-vintage bg-parchment p-4 hover:border-ink transition"
            >
              <p className="font-serif font-bold line-clamp-2">{history.title}</p>

              <p className="text-sm text-ink-muted mt-2 line-clamp-3">
                {history.summary}
              </p>

              <span className="text-xs text-sepia-dark mt-auto pt-3 block truncate">
                {history.period}
              </span>
            </Link>
          ))}
        </div>

        {histories.length === 0 && !isLoading && (
          <p className="text-sm text-ink-muted">
            Hələ arxivə məlumat əlavə edilməyib.
          </p>
        )}
      </section>

      {/* 3 Sütunlu Qəzet Bölməsi */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tarixi Dövrlər */}
        <div className="bg-paper border border-border-vintage p-5">
          <div className="flex items-center justify-between border-b border-ink pb-2 mb-4">
            <h3 className="text-xl font-bold">Tarixi Dövrlər</h3>

            <Link to="/archive/period" className="text-xs underline hover:text-sepia">
              Hamısına bax →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {featuredPeriods.slice(0, 4).map((period) => (
              <Link
                key={period._id}
                to={`/history/${period._id}`}
                className="h-32 overflow-hidden flex flex-col justify-center border border-border-vintage bg-parchment p-3 hover:border-ink transition"
              >
                <p className="font-serif font-bold text-sm line-clamp-2">
                  {period.title}
                </p>

                <p className="text-xs text-ink-muted mt-1 line-clamp-1">
                  {period.period}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Tarixi Şəxsiyyətlər */}
        <div className="bg-paper border border-border-vintage p-5">
          <div className="flex items-center justify-between border-b border-ink pb-2 mb-4">
            <h3 className="text-xl font-bold">Tarixi Şəxsiyyətlər</h3>

            <Link to="/archive/figure" className="text-xs underline hover:text-sepia">
              Hamısına bax →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {featuredFigures.slice(0, 4).map((person) => (
              <Link
                key={person._id}
                to={`/history/${person._id}`}
                className="h-32 overflow-hidden flex flex-col justify-center border border-border-vintage bg-parchment p-3 hover:border-ink transition"
              >
                <div className="flex items-center justify-between">
                  <p className="font-serif font-bold line-clamp-1">{person.title}</p>

                  <span className="text-xs text-ink-muted">
                    {person.period}
                  </span>
                </div>

                <p className="text-xs text-sepia-dark mt-0.5 line-clamp-2">
                  {person.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Mühüm Hadisələr */}
        <div className="bg-paper border border-border-vintage p-5">
          <div className="flex items-center justify-between border-b border-ink pb-2 mb-4">
            <h3 className="text-xl font-bold">Mühüm Hadisələr</h3>

            <Link to="/archive/event" className="text-xs underline hover:text-sepia">
              Hamısına bax →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {featuredEvents.slice(0, 4).map((ev) => (
              <Link
                key={ev._id}
                to={`/history/${ev._id}`}
                className="h-32 overflow-hidden flex flex-col justify-center border border-border-vintage bg-parchment p-3 hover:border-ink transition"
              >
                <div className="flex flex-col gap-2">
                  <span className="font-serif font-bold text-sepia-dark min-w-11">
                    {ev.period}
                  </span>

                  <span className="text-sm line-clamp-2">{ev.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}