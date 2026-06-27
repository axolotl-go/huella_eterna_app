"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Eye, EyeOff, Loader2, PawPrint } from "lucide-react";
import { useRouter } from "next/navigation";

import { SignUp } from "@/api/user.login";

const fields = [
  {
    label: "Nombre completo",
    name: "name",
    type: "text",
    required: true,
    autoComplete: "name",
  },
  {
    label: "Correo electrónico",
    name: "email",
    type: "email",
    required: true,
    autoComplete: "email",
  },
  {
    label: "Contraseña",
    name: "password_hash",
    type: "password",
    required: true,
    autoComplete: "new-password",
  },
  {
    label: "Teléfono",
    name: "phone",
    type: "tel",
    required: false,
    autoComplete: "tel",
  },
  {
    label: "Dirección",
    name: "address",
    type: "text",
    required: true,
    autoComplete: "street-address",
  },
] as const;

type FormData = {
  name: string;
  email: string;
  password_hash: string;
  phone: string;
  address: string;
};

export default function SignupPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    password_hash: "",
    phone: "",
    address: "",
  });

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setIsLoading(true);

    try {
      // Reemplazar por Register(form)
      await SignUp({
        name: form.name,
        email: form.email,
        password_hash: form.password_hash,
        phone: form.phone,
        address: form.address,
      });

      router.push("/login");
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : "No fue posible completar la operación.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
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

            <h1 className="text-2xl font-bold text-white">Crear cuenta</h1>

            <p className="mt-1 text-sm text-white/70">
              Únete y dale a tu mascota el último adiós que merece
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5 px-8 py-7">
            {fields.map((field) => (
              <div key={field.name} className="space-y-1.5">
                <label
                  htmlFor={field.name}
                  className="text-xs font-semibold uppercase tracking-wider text-neutral-500"
                >
                  {field.label}

                  {field.required && (
                    <span className="ml-1 text-red-400">*</span>
                  )}
                </label>

                <div className="relative">
                  <input
                    id={field.name}
                    name={field.name}
                    type={
                      field.type === "password"
                        ? showPassword
                          ? "text"
                          : "password"
                        : field.type
                    }
                    value={form[field.name]}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    required={field.required}
                    autoComplete={field.autoComplete}
                    placeholder={field.type === "password" ? "••••••••" : ""}
                    minLength={field.name === "password_hash" ? 8 : undefined}
                    className="
                      w-full
                      rounded-xl
                      border
                      border-neutral-200
                      px-3.5
                      py-2.5
                      pr-10
                      text-sm
                      outline-none
                      transition-all
                      focus:border-primary
                      focus:ring-2
                      focus:ring-primary/20
                    "
                  />

                  {field.type === "password" && (
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="
                        absolute
                        right-3
                        top-1/2
                        -translate-y-1/2
                        text-neutral-400
                        transition-colors
                        hover:text-primary
                      "
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {error && (
              <div
                className="
                  rounded-xl
                  border
                  border-red-100
                  bg-red-50
                  px-3.5
                  py-2.5
                "
              >
                <p className="text-xs text-red-600">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="
                flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-primary
                px-4
                py-2.5
                text-sm
                font-semibold
                text-white
                transition-all
                hover:bg-primary/90
                disabled:cursor-not-allowed
                disabled:opacity-60
              "
            >
              {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}

              {isLoading ? "Procesando..." : "Crear cuenta"}
            </button>

            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-neutral-100" />
              <span className="text-xs text-neutral-400">o</span>
              <div className="h-px flex-1 bg-neutral-100" />
            </div>

            <p className="text-center text-sm text-neutral-500">
              ¿Ya tienes cuenta?{" "}
              <Link
                href="/login"
                className="
                  font-semibold
                  text-primary
                  hover:underline
                "
              >
                Iniciar sesión
              </Link>
            </p>
          </form>
        </div>

        <div className="mt-6 flex justify-center">
          <Link
            href="/"
            className="
              flex
              items-center
              gap-1.5
              text-sm
              text-neutral-400
              transition-colors
              hover:text-primary
            "
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Link>
        </div>

        <p className="mt-4 text-center text-xs text-neutral-300">
          © {new Date().getFullYear()} Funeraria Huella Eterna · Todos los
          derechos reservados
        </p>
      </div>
    </div>
  );
}
