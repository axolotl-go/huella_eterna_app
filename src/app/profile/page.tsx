"use client";

import Auth from "@/lib/auth";
import { MapPin } from "lucide-react";
import { useEffect, useState } from "react";

interface UserProfile {
  name: string;
  phone: string;
  email: string;
  address: string;
  password: string;
}

export default function Page() {
  const [form, setForm] = useState<UserProfile>({
    name: "",
    phone: "",
    email: "",
    address: "",
    password: "",
  });

  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    async function UserData() {
      const { name, email, phone, address, role } = await Auth();

      setForm({
        name,
        email,
        phone,
        address,
        password: "",
      });

      setRole(role);
    }

    UserData();
  }, []);

  const handleChange =
    (field: keyof UserProfile) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({
        ...prev,
        [field]: e.target.value,
      }));
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Llamar al backend
    console.log(form);
  };

  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Encabezado de la página */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Configuración
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Gestiona la información de tu cuenta, datos de contacto y seguridad.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Columna Izquierda: Tarjeta de Presentación / Avatar */}
          <div className="space-y-6 lg:col-span-1">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col items-center text-center">
                {/* Avatar con iniciales o placeholder estilo moderno */}
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-emerald-600 text-3xl font-bold text-white shadow-md ring-4 ring-green-50">
                  {form.name
                    ? form.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()
                    : "U"}
                </div>

                <h2 className="mt-4 text-xl font-bold text-slate-800">
                  {form.name || "Usuario"} ({role})
                </h2>
                <p className="text-sm text-slate-500">{form.email}</p>

                <div className="mt-4 inline-flex items-center rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/10">
                  Perfil Activo
                </div>
              </div>

              <hr className="my-6 border-slate-100" />

              <div className="space-y-4 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="shrink-0 mt-0.5 text-emerald-700" />

                  <span
                    className="min-w-0"
                    style={{ overflowWrap: "anywhere" }}
                  >
                    {form.address || "Ubicación no especificada"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Formulario Principal */}
          <div className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
            >
              {/* Sección Datos Personales */}
              <div className="p-6 sm:p-8">
                <h3 className="text-lg font-bold leading-6 text-slate-900 mb-6 pb-2 border-b border-slate-100">
                  Información Personal
                </h3>

                <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">
                      Nombre completo
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={handleChange("name")}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 transition placeholder:text-slate-400 focus:border-green-500 focus:outline-none focus:ring-4 focus:ring-green-500/10"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={handleChange("phone")}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 transition placeholder:text-slate-400 focus:border-green-500 focus:outline-none focus:ring-4 focus:ring-green-500/10"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">
                      Correo electrónico
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={handleChange("email")}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 transition placeholder:text-slate-400 focus:border-green-500 focus:outline-none focus:ring-4 focus:ring-green-500/10"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">
                      Dirección
                    </label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={handleChange("address")}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 transition placeholder:text-slate-400 focus:border-green-500 focus:outline-none focus:ring-4 focus:ring-green-500/10"
                    />
                  </div>
                </div>

                {/* Sección de Seguridad */}
                <h3 className="text-lg font-bold leading-6 text-slate-900 mt-10 mb-6 pb-2 border-b border-slate-100">
                  Seguridad de la Cuenta
                </h3>

                <div className="space-y-2 max-w-md">
                  <label className="text-sm font-semibold text-slate-700">
                    Nueva contraseña
                  </label>
                  <input
                    type="password"
                    value={form.password}
                    onChange={handleChange("password")}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 transition placeholder:text-slate-400 focus:border-green-500 focus:outline-none focus:ring-4 focus:ring-green-500/10"
                  />
                  <p className="text-xs text-slate-500 pt-1">
                    Deja este campo en blanco si no deseas cambiar tu contraseña
                    actual.
                  </p>
                </div>
              </div>

              {/* Botonera inferior */}
              <div className="bg-slate-50 px-6 py-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <button
                  type="button"
                  className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-green-700 hover:to-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
                >
                  Guardar cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
