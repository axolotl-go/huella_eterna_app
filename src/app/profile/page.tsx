"use client";

import { ChangePassword, EditUser, UserPassword } from "@/api/user.login";
import Auth from "@/lib/auth";
import {
  MapPin,
  User,
  Phone,
  Mail,
  CheckCircle2,
  Loader2,
  Save,
  RotateCcw,
  EyeOff,
  Eye,
} from "lucide-react";
import { useEffect, useState } from "react";

interface UserProfile {
  name: string;
  phone: string;
  email: string;
  address: string;
}

export default function Page() {
  const [form, setForm] = useState<UserProfile>({
    name: "",
    phone: "",
    email: "",
    address: "",
  });

  const [password, setPassword] = useState<UserPassword>({
    password: "",
    current_password: "",
    confirm_password: "",
  });

  const [initialForm, setInitialForm] = useState<UserProfile>(form);
  const [role, setRole] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const [error, setError] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    async function UserData() {
      try {
        const data = await Auth();
        const loadedForm = {
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          address: data.address || "",
        };

        setForm(loadedForm);
        setInitialForm(loadedForm);
        setRole(data.role || "Usuario");
      } catch (error) {
        console.error("Error al cargar datos de usuario:", error);
      }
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

  // CORREGIDO: Ahora actualiza el estado 'password' y no 'form'
  const handlePassword =
    (field: keyof UserPassword) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setPassword((prev) => ({
        ...prev,
        [field]: e.target.value,
      }));
    };

  // CORREGIDO: Se agregó 'async', el bloque 'catch' y feedback visual básico
  const SumbitChangePassword = async () => {
    if (password.password !== password.confirm_password) {
      setIsError(true);
      setError("Las contraseñas no coinciden");
      setTimeout(() => setIsError(false), 3000);
      return;
    }
    try {
      await ChangePassword(password);
      setPassword({ password: "", current_password: "", confirm_password: "" });
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (error) {
      console.error("Error al cambiar contraseña:", error);
      setIsError(true);
      setError("Hubo un error al cambiar la contraseña");
      setTimeout(() => setIsError(false), 3000);
    }
  };

  const handleReset = () => {
    setForm(initialForm);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setIsSuccess(false);

    try {
      console.log("Guardando datos:", form);

      await EditUser(form);

      setInitialForm(form);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (error) {
      console.error(error);
      setIsError(true);
      setError("Hubo un error al cambiar los datos");
      setTimeout(() => setIsError(false), 3000);
    } finally {
      setIsSaving(false);
    }
  };

  const getInitials = (name: string) => {
    if (!name) return "U";
    return name
      .split(" ")
      .filter(Boolean)
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <main className="p-4 max-w-6xl mx-auto">
      {/* Encabezado */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-600">
          <span>Ajustes de Cuenta</span>
        </div>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
          Configuración del Perfil
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Administra tus credenciales, datos de contacto y opciones de
          seguridad.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Columna Izquierda: Tarjeta de Presentación / Avatar */}
        <div className="space-y-6 lg:col-span-1">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <div className="flex flex-col items-center text-center">
              <div className="relative group">
                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-700 text-3xl font-bold text-white shadow-lg ring-4 ring-emerald-50">
                  {getInitials(form.name)}
                </div>
              </div>

              <h2 className="mt-4 text-lg font-bold text-slate-900 w-full truncate">
                {form.name || "Cargando..."}
              </h2>
              <p className="text-xs text-slate-500 w-full truncate">
                {form.email}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                {role && (
                  <span className="inline-flex items-center capitalize rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-200">
                    Rol: {role}
                  </span>
                )}
              </div>
            </div>

            <hr className="my-6 border-slate-100" />

            <div className="space-y-3.5 text-sm text-slate-600">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <Mail className="h-4 w-4" />
                </div>
                <span className="truncate text-xs font-medium text-slate-700">
                  {form.email || "No registrado"}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <Phone className="h-4 w-4" />
                </div>
                <span className="text-xs font-medium text-slate-700 truncate">
                  {form.phone || "No especificado"}
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 mt-0.5">
                  <MapPin className="h-4 w-4" />
                </div>
                <span className="text-xs font-medium text-slate-700 leading-relaxed line-clamp-2">
                  {form.address || "Dirección no registrada"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Formulario Principal */}
        <div className="lg:col-span-2">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200/80 bg-white shadow-sm overflow-hidden"
          >
            <div className="p-6 sm:p-8 space-y-8">
              {isSuccess && (
                <div className="flex items-center gap-3 rounded-xl bg-emerald-50 p-4 text-emerald-800 border border-emerald-200/60 animate-in fade-in duration-200">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                  <p className="text-sm font-medium">
                    Los cambios han sido guardados correctamente.
                  </p>
                </div>
              )}

              {isError && (
                <div className="flex items-center gap-3 rounded-xl bg-red-50 p-4 text-red-800 border border-red-200/60 animate-in fade-in duration-200">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-red-600" />
                  <p className="text-sm font-medium">{error}</p>
                </div>
              )}

              {/* Sección 1: Datos Personales */}
              <div>
                <div className="flex items-center gap-2 mb-6 pb-3 border-b border-slate-100">
                  <User className="h-5 w-5 text-emerald-600" />
                  <h3 className="text-base font-bold text-slate-900">
                    Información Personal
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-y-5 sm:grid-cols-2 sm:gap-x-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">
                      Nombre completo
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={handleChange("name")}
                      placeholder="Ej. Juan Pérez"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/30 px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={handleChange("phone")}
                      placeholder="+52 871 000 0000"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/30 px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">
                      Correo electrónico
                    </label>
                    <input
                      disabled
                      type="text"
                      value={form.email}
                      className="w-full rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-2.5 text-sm text-slate-500 cursor-not-allowed"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">
                      Dirección
                    </label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={handleChange("address")}
                      placeholder="Calle, Número, Colonia"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/30 px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
                    />
                  </div>
                </div>
              </div>

              {/* Sección 2: Seguridad */}
              <div>
                <div className="flex items-center gap-2 mb-6 pb-3 border-b border-slate-100">
                  <Eye className="h-5 w-5 text-emerald-600" />
                  <h3 className="text-base font-bold text-slate-900">
                    Seguridad y Accesos
                  </h3>
                </div>

                <div className="space-y-4 max-w-md">
                  {/* Contraseña actual */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">
                      Contraseña actual
                    </label>
                    <div className="relative">
                      <input
                        type={showCurrentPassword ? "text" : "password"}
                        value={password.current_password}
                        onChange={handlePassword("current_password")}
                        placeholder="••••••••••••"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/30 py-2.5 pl-3.5 pr-10 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowCurrentPassword(!showCurrentPassword)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
                      >
                        {showCurrentPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Nueva contraseña */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">
                      Nueva contraseña
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password.password}
                        onChange={handlePassword("password")}
                        placeholder="••••••••••••"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/30 py-2.5 pl-3.5 pr-10 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Repetir nueva contraseña */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">
                      Repetir nueva contraseña
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={password.confirm_password}
                        onChange={handlePassword("confirm_password")}
                        placeholder="••••••••••••"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/30 py-2.5 pl-3.5 pr-10 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                    <p className="pt-1 text-[11px] text-slate-400">
                      La nueva contraseña debe coincidir en ambos campos.
                    </p>
                  </div>

                  {/* CORREGIDO: type="button" para evitar submit accidental */}
                  <button
                    type="button"
                    onClick={SumbitChangePassword}
                    className="mt-2 w-full sm:w-auto inline-flex justify-center items-center rounded-xl bg-slate-800 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-slate-700 active:scale-95"
                  >
                    Cambiar contraseña
                  </button>
                </div>
              </div>
            </div>

            {/* Botonera Inferior (Perfil) */}
            <div className="bg-slate-50/80 px-6 py-4 flex items-center justify-end gap-3 border-t border-slate-100">
              <button
                type="button"
                onClick={handleReset}
                disabled={isSaving}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 active:scale-95 disabled:opacity-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Deshacer
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 active:scale-95 disabled:opacity-70"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Guardando...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    Guardar cambios
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
