"use client";

import { OrderUserResponse, ViewProfile } from "@/api/orden.route";
import { Create, UpdateProfile } from "@/api/user.admin";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

// Interfaces para tipado estricto
interface StatProps {
  value: string | number;
  title: string;
}

interface SelectOption {
  label: string;
  value: string;
}

interface InfoFieldProps {
  title: string;
  name: string;
  value?: string;
  isEditing: boolean;
  type?: string;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => void;
  options?: SelectOption[];
}

interface PetProps {
  folio: string;
  pet_name: string;
  species: string;
  death_date: string | null;
  creation_date: string;
}

export default function ProfilePage() {
  const params = useParams();
  const userId = typeof params?.id === "string" ? Number(params.id) : undefined;

  // Estados de datos y UI
  const [data, setData] = useState<OrderUserResponse | null>(null);
  const [formData, setFormData] = useState<Partial<Create>>({});
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProfile() {
      if (typeof userId !== "number" || Number.isNaN(userId)) {
        setError("Identificador de usuario inválido.");
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);
        const res = await ViewProfile(userId);
        setData(res);
        setFormData(res as Partial<Create>); // Inicializar formulario con datos actuales
      } catch (err) {
        console.error(err);
        setError("No se pudo cargar la información del usuario.");
      } finally {
        setIsLoading(false);
      }
    }

    loadProfile();
  }, [userId]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCancel = () => {
    if (data) {
      setFormData(data as Partial<Create>);
    }
    setIsEditing(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;

    try {
      setIsSaving(true);
      await UpdateProfile(userId, formData as Create);

      // Actualizamos la vista local con la información editada
      setData((prev) => (prev ? { ...prev, ...formData } : null));
      setIsEditing(false);
    } catch (err) {
      console.error(err);
      alert("Ocurrió un error al guardar los cambios.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4">
        <p className="text-gray-500 font-medium animate-pulse">
          Cargando perfil...
        </p>
      </main>
    );
  }

  if (error || !data) {
    return (
      <main className="p-4">
        <div className="rounded-2xl bg-red-50 p-6 text-center text-red-600 border border-red-100">
          <p className="font-semibold">{error || "Usuario no encontrado"}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="p-4 md:p-8 max-w-7xl mx-auto">
      <form onSubmit={handleSave} className="space-y-8">
        {/* Encabezado y Acciones */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
              Panel de Administración
            </p>
            <h1 className="mt-1 text-4xl font-extrabold tracking-tight text-gray-950">
              Perfil de Usuario
            </h1>
          </div>

          {/* Acciones para Admin */}
          {data.role && (
            <div>
              {!isEditing ? (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/10 transition-all hover:bg-emerald-700 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
                >
                  Editar Perfil
                </button>
              ) : (
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleCancel}
                    disabled={isSaving}
                    className="rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-all hover:bg-gray-50 disabled:opacity-50"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-emerald-700 disabled:opacity-50"
                  >
                    {isSaving ? "Guardando..." : "Guardar Cambios"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Tarjeta de Resumen / Header */}
        <section className="overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-xl">
          <div className="flex flex-col justify-between gap-8 p-6 md:p-8 lg:flex-row lg:items-center">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-950">
                  {data.name}{" "}
                  <span className="text-lg font-normal capitalize text-gray-500">
                    ({data.role})
                  </span>
                </h2>
                <p className="mt-1 text-sm font-medium text-emerald-700">
                  Cliente desde {data.creation_date ?? "Fecha no disponible"}
                </p>
              </div>
            </div>

            {/* Grid de Estadísticas */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:w-80">
              <Stat value={data.orders?.length || 0} title="Órdenes" />
              <Stat value={0} title="Pendientes" />
              <Stat value={data.orders?.length || 0} title="Finalizadas" />
            </div>
          </div>
        </section>

        {/* Sección: Información Personal */}
        <section className="rounded-3xl border border-gray-100 bg-white p-6 md:p-8 shadow-xl">
          <h3 className="mb-6 text-xl font-bold tracking-tight text-gray-950">
            Información Personal
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoField
              title="Nombre Completo"
              name="name"
              value={formData.name ?? ""}
              isEditing={isEditing}
              onChange={handleChange}
            />
            <InfoField
              title="Correo Electrónico"
              name="email"
              type="email"
              value={formData.email ?? ""}
              isEditing={isEditing}
              onChange={handleChange}
            />
            <InfoField
              title="Teléfono"
              name="phone"
              value={formData.phone ?? ""}
              isEditing={isEditing}
              onChange={handleChange}
            />
            <InfoField
              title="Dirección"
              name="address"
              value={formData.address ?? ""}
              isEditing={isEditing}
              onChange={handleChange}
            />
            <InfoField
              title="Rol del Usuario"
              name="role"
              value={formData.role ?? "client"}
              isEditing={isEditing}
              onChange={handleChange}
              options={[
                { label: "Cliente", value: "client" },
                { label: "Administrador", value: "admin" },
              ]}
            />
          </div>
        </section>

        {/* Sección: Mascotas Registradas */}
        <section className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl">
          <div className="border-b border-gray-100 bg-gray-50/50 p-6">
            <h3 className="text-xl font-bold tracking-tight text-gray-950">
              Mascotas Registradas
            </h3>
          </div>
          {data.orders && data.orders.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {data.orders.map((item, index) => (
                <Pet
                  key={item.folio || index}
                  folio={item.folio}
                  creation_date={item.creation_date}
                  pet_name={item.pet_name}
                  species={item.species}
                  death_date={item.death_date}
                />
              ))}
            </div>
          ) : (
            <div className="p-6 text-sm text-gray-600">
              No hay mascotas registradas
            </div>
          )}
        </section>
      </form>
    </main>
  );
}

// Subcomponentes
function Stat({ value, title }: StatProps) {
  return (
    <div className="rounded-2xl bg-emerald-50/50 border border-emerald-100/40 p-4 text-center transition-all hover:bg-emerald-50">
      <span className="block text-2xl font-extrabold text-emerald-900">
        {value}
      </span>
      <span className="text-xs font-medium text-emerald-700/80 uppercase tracking-wider">
        {title}
      </span>
    </div>
  );
}

function InfoField({
  title,
  name,
  value,
  isEditing,
  type = "text",
  onChange,
  options,
}: InfoFieldProps) {
  return (
    <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4 transition-all focus-within:border-emerald-500 focus-within:bg-white hover:border-emerald-200">
      <label
        htmlFor={name}
        className="block text-xs font-semibold uppercase tracking-wider text-gray-400"
      >
        {title}
      </label>

      {isEditing ? (
        options ? (
          <select
            id={name}
            name={name}
            value={value || ""}
            onChange={onChange}
            className="mt-1 block w-full rounded-lg border border-gray-300 bg-white p-2 text-sm font-semibold text-gray-800 focus:border-emerald-500 focus:outline-none"
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            id={name}
            type={type}
            name={name}
            value={value || ""}
            onChange={onChange}
            className="mt-1 block w-full rounded-lg border border-gray-300 bg-white p-2 text-sm font-semibold text-gray-800 focus:border-emerald-500 focus:outline-none"
          />
        )
      ) : (
        <span className="mt-1 block text-base font-semibold text-gray-800">
          {value || "—"}
        </span>
      )}
    </div>
  );
}

function Pet({
  pet_name,
  species,
  death_date,
  folio,
  creation_date,
}: PetProps) {
  return (
    <div className="flex items-center justify-between p-6 transition-all hover:bg-slate-50/80">
      <div className="flex flex-col gap-1">
        <h4 className="font-bold text-gray-950">{pet_name}</h4>

        <p className="text-sm text-gray-600">
          <span className="font-medium">Fecha de Creación:</span>{" "}
          {creation_date ?? "No registrada"}
        </p>

        <p className="text-sm text-gray-600">
          <span className="font-medium">Folio:</span> {folio}
        </p>

        <p className="text-sm text-gray-600">
          <span className="font-medium">Especie:</span> {species}
        </p>

        <p className="text-sm text-gray-600">
          <span className="font-medium">Fecha de fallecimiento:</span>{" "}
          {death_date ?? "No registrada"}
        </p>
      </div>

      <Link
        href={`/admin/ordenes/${folio}`}
        className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold text-gray-700 transition-all hover:bg-emerald-600 hover:text-white active:scale-[0.95]"
      >
        Ver ficha
      </Link>
    </div>
  );
}
