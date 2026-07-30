"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  PawPrint,
  TriangleAlert,
} from "lucide-react";
import { Login } from "@/api/user.login";
import { useRouter } from "next/navigation";

export default function Page() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, SetisLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const router = useRouter();

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    SetisLoading(true);

    try {
      await Login({
        email: form.email,
        password: form.password,
      });

      router.refresh();

      setTimeout(() => {
        router.push("/dashboard");
      }, 3000); // time to refresh app
    } catch {
      setError("Error");
    } finally {
      SetisLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-xl shadow-primary/5">
          {/* Header */}
          <div className="bg-primary px-8 py-6">
            <div className="mb-4 flex items-center gap-2">
              <PawPrint className="h-7 w-7 text-white/80" />
              <span className="text-lg font-bold tracking-tight text-white">
                Funeraria Huella Eterna
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-white">
              Iniciar sesión
            </h1>

            <p className="mt-1 text-sm text-white/70">
              Ingresa tus credenciales para continuar
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5 px-8 py-7">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Correo electrónico
              </label>

              <input
                type="email"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="tu@correo.com"
                required
                autoComplete="email"
                className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Contraseña
                </label>

                <a
                  href="#"
                  className="text-xs text-primary/70 transition-colors hover:text-primary"
                >
                  ¿Olvidaste tu contraseña?
                </a>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => handleChange("password", e.target.value)}
                  placeholder="••••••••"
                  required
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 pr-10 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 transition-colors hover:text-primary"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 px-3.5 py-2.5">
                <TriangleAlert className="text-xs text-red-500" />
                <p className="text-xs text-red-600">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}

              {isLoading ? "Iniciando sesión..." : "Iniciar sesión"}
            </button>

            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-neutral-100" />
              <span className="text-xs text-neutral-400">o</span>
              <div className="h-px flex-1 bg-neutral-100" />
            </div>

            <p className="text-center text-sm text-neutral-500">
              ¿No tienes cuenta?{" "}
              <Link
                href="/signup"
                className="font-semibold text-primary hover:underline"
              >
                Crear una cuenta
              </Link>
            </p>
          </form>
        </div>

        <div className="mt-6 flex justify-center">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-sm text-neutral-700 transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Link>
        </div>

        <p className="mt-4 text-center text-xs text-neutral-700">
          © {new Date().getFullYear()} Funeraria Huella Eterna · Todos los
          derechos reservados
        </p>
      </div>
    </div>
  );
}
