import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <section className="w-full max-w-md rounded-2xl border bg-white p-8 shadow-sm">
        <p className="text-sm font-medium text-blue-600">
          AI Agent To Do Training
        </p>

        <h1 className="mt-2 text-3xl font-semibold text-slate-900">Giriş yap</h1>

        <p className="mt-4 text-slate-600">
          E-posta ve parolanızla oturum açarak görevlerinize devam edin.
        </p>

        <LoginForm />
      </section>
    </main>
  );
}
