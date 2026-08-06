import { hasSupabaseEnv } from "@/lib/supabase/env";

export default function Home() {
  const supabaseConfigured = hasSupabaseEnv();

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <section className="w-full max-w-xl rounded-2xl border bg-white p-8 shadow-sm">
        <p className="text-sm font-medium text-blue-600">
          AI Agent To Do Training
        </p>

        <h1 className="mt-2 text-3xl font-semibold text-slate-900">
          Eğitim başlangıç projesi hazır
        </h1>

        <p className="mt-4 text-slate-600">
          Authentication, görev yönetimi ve AI özellikleri canlı demo sırasında
          geliştirilecek.
        </p>

        <div className="mt-6 rounded-lg bg-slate-100 p-4 text-sm text-slate-700">
          Supabase bağlantı ayarları:{" "}
          <strong>{supabaseConfigured ? "Hazır" : "Eksik"}</strong>
        </div>

        <a
          href="/login"
          className="mt-6 inline-flex rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          Giriş yap
        </a>
      </section>
    </main>
  );
}