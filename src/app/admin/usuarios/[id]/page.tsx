"use client";
import { OrderUserResponse, ViewProfile } from "@/api/orden.route";
import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

// Interfaces para tipado estricto
interface StatProps {
  value: string;
  title: string;
}

interface InfoProps {
  title: string;
  value?: string;
}

interface ActionButtonProps {
  text: string;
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

  const [data, setData] = useState<OrderUserResponse>();

  useEffect(() => {
    async function Load() {
      try {
        if (typeof userId !== "number" || Number.isNaN(userId)) return;
        const res = await ViewProfile(userId);
        setData(res);
      } catch {
        return <div>No hay aqui nada</div>;
      }
    }

    Load();
  }, [userId]);

  return (
    <main className="min-h-screen p-4 md:p-8 antialiased text-gray-900">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Título de bienvenida */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
            Bienvenido de nuevo
          </p>
          <h1 className="mt-1 text-4xl font-extrabold tracking-tight text-gray-950">
            Mi Perfil
          </h1>
        </div>

        {/* Tarjeta de Resumen / Header */}
        <section className="overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-xl">
          <div className="flex flex-col justify-between gap-8 p-6 md:p-8 lg:flex-row lg:items-center">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-gray-950">
                  {data?.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-emerald-700">
                  Cliente desde {data?.creation_date}
                </p>
                <button className="mt-4 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/10 transition-all hover:bg-emerald-700 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]">
                  Editar Perfil
                </button>
              </div>
            </div>

            {/* Grid de Estadísticas */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2 lg:w-80">
              <Stat value="12" title="Órdenes" />
              <Stat value="1" title="Pendientes" />
              <Stat value="11" title="Finalizadas" />
            </div>
          </div>
        </section>

        {/* Contenido Principal */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Sección: Información Personal */}
          <section className="rounded-3xl border border-gray-100 bg-white p-6 md:p-8 shadow-xl lg:col-span-2">
            <h3 className="mb-6 text-xl font-bold tracking-tight text-gray-950">
              Información Personal
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <Info title="Nombre Completo" value={data?.name} />
              <Info title="Correo Electrónico" value={data?.email} />
              <Info title="Teléfono" value={data?.phone} />
              <Info title="Dirección" value={data?.address} />
            </div>
          </section>

          {/* Sección: Gestión de Cuenta */}
          <section className="flex flex-col justify-between rounded-3xl border border-gray-100 bg-white p-6 md:p-8 shadow-xl">
            <div>
              <h3 className="mb-6 text-xl font-bold tracking-tight text-gray-950">
                Ajustes de Cuenta
              </h3>
              <div className="space-y-3">
                <ActionButton text="Cambiar contraseña" />
              </div>
            </div>

            <button className="mt-6 w-full rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition-all hover:bg-red-600 hover:text-white active:scale-[0.98]">
              Borrar Cuenta Permanentemente
            </button>
          </section>
        </div>

        {/* Sección: Mascotas Registradas */}
        <section className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl">
          <div className="border-b border-gray-100 bg-gray-50/50 p-6">
            <h3 className="text-xl font-bold tracking-tight text-gray-950">
              Mascotas Registradas
            </h3>
          </div>
          <div className="divide-y divide-gray-100">
            {data?.orders.map((item, index) => (
              <Pet
                key={index}
                folio={item.folio}
                creation_date={item.creation_date}
                pet_name={item.pet_name}
                species={item.species}
                death_date={item.death_date}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

// Subcomponentes Optimizados y Tipados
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

function Info({ title, value }: InfoProps) {
  return (
    <div className="rounded-2xl bg-slate-50 border border-slate-100 p-4 transition-all hover:border-emerald-200 hover:bg-white">
      <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400">
        {title}
      </span>
      <span className="mt-1 block text-base font-semibold text-gray-800">
        {value}
      </span>
    </div>
  );
}

function ActionButton({ text }: ActionButtonProps) {
  return (
    <button className="w-full rounded-xl bg-slate-50 border border-slate-100 py-3 px-4 text-left text-sm font-semibold text-gray-700 transition-all hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 active:scale-[0.99]">
      {text}
    </button>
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
          <span className="font-medium">Fecha de Creacion:</span>{" "}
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
