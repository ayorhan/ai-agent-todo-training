import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "./actions";

export default async function TasksPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/login");
  }

  const email =
    typeof data.claims.email === "string" ? data.claims.email : null;

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <section className="w-full max-w-xl rounded-2xl border bg-white p-8 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-blue-600">
              AI Agent To Do Training
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">
              Görevler
            </h1>
          </div>

          <form action={signOut}>
            <button
              type="submit"
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Çıkış yap
            </button>
          </form>
        </div>

        <p className="mt-4 text-slate-600">
          Oturum açık
          {email ? (
            <>
              : <span className="font-medium text-slate-900">{email}</span>
            </>
          ) : null}
          . Görev listesi bir sonraki adımda eklenecek.
        </p>
      </section>
    </main>
  );
}
