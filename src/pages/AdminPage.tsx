import { useState } from "react";
import {
  useGetHistoriesQuery,
  useCreateHistoryMutation,
  useDeleteHistoryMutation,
  useUpdateHistoryMutation,
} from "../store/apiSlice";

export default function AdminPage() {
  const { data: histories = [], isLoading } = useGetHistoriesQuery();

  const [createHistory, { isLoading: isCreating }] =
    useCreateHistoryMutation();
  const [deleteHistory] = useDeleteHistoryMutation();
  const [updateHistory, { isLoading: isUpdating }] =
    useUpdateHistoryMutation();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<"period" | "figure" | "event">(
    "event"
  );
  const [period, setPeriod] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  function resetForm() {
    setEditingId(null);
    setIsEditing(false);
    setTitle("");
    setCategory("event");
    setPeriod("");
    setEventDate("");
    setSummary("");
    setContent("");
    setImageUrl("");
  }

  function startEditing(item: {
    _id: string;
    title: string;
    category: "period" | "figure" | "event";
    period: string;
    eventDate?: string;
    summary: string;
    content: string;
    imageUrl?: string;
  }) {
    setEditingId(item._id);
    setTitle(item.title);
    setCategory(item.category);
    setPeriod(item.period);
    setEventDate(item.eventDate || "");
    setSummary(item.summary);
    setContent(item.content);
    setImageUrl(item.imageUrl || "");
    setIsEditing(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const data = {
      title,
      category,
      period,
      eventDate: category === "event" ? eventDate : "",
      summary,
      content,
      imageUrl,
    };

    try {
      if (editingId) {
        await updateHistory({
          id: editingId,
          data,
        }).unwrap();

        alert("Tarixi məlumat yeniləndi!");
      } else {
        await createHistory(data).unwrap();

        alert("Tarixi məlumat uğurla əlavə edildi!");
      }

      resetForm();
    } catch {
      alert("Əməliyyat zamanı xəta baş verdi.");
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Bu tarixi məlumatı silmək istəyirsən?")) return;

    try {
      await deleteHistory(id).unwrap();
      alert("Məlumat silindi!");
    } catch {
      alert("Silinmə zamanı xəta baş verdi.");
    }
  }

  return (
    <div className="min-h-screen bg-[#f3eadb] p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-serif text-[#5b3928] mb-2">
          Admin Panel
        </h1>

        <p className="text-[#80634e] mb-8">
          Whispers of History — Tarixi məlumatların idarə edilməsi
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-[#fffaf0] p-6 rounded-xl shadow mb-10 space-y-4"
        >
          <h2 className="text-xl font-semibold text-[#5b3928]">
            {isEditing
              ? "Tarixi məlumatı redaktə et"
              : "Yeni tarixi məlumat əlavə et"}
          </h2>

          <input
            className="w-full p-3 border rounded"
            placeholder="Başlıq"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <select
            className="w-full p-3 border rounded"
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as "period" | "figure" | "event")
            }
          >
            <option value="event">Tarixi hadisə</option>
            <option value="figure">Tarixi şəxsiyyət</option>
            <option value="period">Tarixi dövr</option>
          </select>

          <input
            className="w-full p-3 border rounded"
            placeholder="Tarixi dövr (məsələn: XIX əsr)"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            required
          />

          {category === "event" && (
            <div>
              <label className="block text-sm text-[#5b3928] mb-2">
                Hadisənin günü və ayı (MM-DD)
              </label>
              <input
                type="text"
                className="w-full p-3 border rounded"
                placeholder="Məsələn: 05-28"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                pattern="(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])"
                title="Tarixi MM-DD formatında yazın. Məsələn: 05-28"
              />
            </div>
          )}

          <textarea
            className="w-full p-3 border rounded"
            placeholder="Qısa xülasə"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            required
            rows={3}
          />

          <textarea
            className="w-full p-3 border rounded"
            placeholder="Ətraflı tarixi məlumat"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows={6}
          />

          <input
            className="w-full p-3 border rounded"
            placeholder="Şəkil URL-i (istəyə bağlı)"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={isCreating || isUpdating}
              className="bg-[#6b4632] text-white px-6 py-3 rounded-lg hover:bg-[#503322] disabled:opacity-50 transition"
            >
              {isUpdating
                ? "Yenilənir..."
                : isCreating
                  ? "Əlavə edilir..."
                  : isEditing
                    ? "Dəyişiklikləri yadda saxla"
                    : "Məlumatı əlavə et"}
            </button>

            {isEditing && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-[#e8d5b9] text-[#5b3928] px-6 py-3 rounded-lg hover:bg-[#dcc3a0] transition"
              >
                Ləğv et
              </button>
            )}
          </div>
        </form>

        <section className="bg-[#fffaf0] p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold text-[#5b3928] mb-5">
            Mövcud tarixi məlumatlar
          </h2>

          {isLoading ? (
            <p>Yüklənir...</p>
          ) : histories.length === 0 ? (
            <p>Hələ heç bir tarixi məlumat əlavə edilməyib.</p>
          ) : (
            <div className="space-y-4">
              {histories.map((item) => (
                <div
                  key={item._id}
                  className="border border-[#d8c4a8] p-4 rounded-lg flex flex-wrap items-start justify-between gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-[#5b3928]">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#80634e]">{item.period}</p>

                    <p className="mt-2">{item.summary}</p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditing(item)}
                      className="bg-[#e8d5b9] text-[#5b3928] px-4 py-2 rounded-lg hover:bg-[#dcc3a0] transition cursor-pointer"
                    >
                      Redaktə et
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
                      className="bg-[#f3d6cf] text-[#8b3a32] px-4 py-2 rounded-lg hover:bg-[#eac1b8] transition cursor-pointer"
                    >
                      Sil
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}