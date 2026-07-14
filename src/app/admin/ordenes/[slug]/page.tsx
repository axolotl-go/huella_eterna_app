"use client";

import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  CircleDollarSign,
  ClipboardList,
  Dog,
  FileText,
  PawPrint,
  Phone,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { FolioOrder, Order } from "@/api/orden.route";
import { useParams } from "next/navigation";

export default function Page() {
  // Datos de ejemplo
  const params = useParams<{ slug: string }>();

  const [data, setData] = useState<Order>();

  useEffect(() => {
    async function load() {
      const res = await FolioOrder(params.slug);
      setData(res);
    }

    load();
  }, [params.slug]);

  const statusColor = (status?: string) => {
    switch (status) {
      case "Pendiente":
        return "bg-yellow-100 text-yellow-700";

      case "En proceso":
        return "bg-blue-100 text-blue-700";

      case "Finalizado":
        return "bg-green-100 text-green-700";

      case "Cancelado":
        return "bg-red-100 text-red-700";

      default:
        return "bg-neutral-100 text-neutral-700";
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/admin/ordenes"
            className="mb-4 inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver
          </Link>

          <h1 className="text-3xl font-bold text-neutral-900">
            Orden {data?.data.folio}
          </h1>

          <p className="mt-2 text-neutral-500">
            Información completa de la solicitud.
          </p>
        </div>

        {/* <span
          className={`rounded-full px-4 py-2 text-sm font-semibold ${statusColor(
            data.status,
          )}`}
        >
          {data.status}
        </span> */}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-neutral-200 bg-white p-4 shadow-sm">
        {/* Estado Actual */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-neutral-500">Estatus:</span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColor(data?.data.status)}`}
          >
            {data?.data.status}
          </span>
        </div>

        {/* Selector y Botón */}
        <div className="flex items-center gap-2">
          <select className="rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-sm font-medium text-neutral-700 outline-none focus:border-primary">
            <option value="Iniciado">Pendiente</option>
            <option value="Iniciado">Iniciado</option>
            <option value="En proceso">En proceso</option>
            <option value="Finalizado">Finalizado</option>
          </select>

          <button
            type="button"
            className="rounded-lg bg-primary px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-primary/90 active:scale-95"
          >
            Cambiar
          </button>
        </div>
      </div>

      {/* Resumen */}
      <div className="grid gap-6 lg:grid-cols-4">
        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <CalendarDays className="mb-3 h-8 w-8 text-primary" />

          <p className="text-xs uppercase text-neutral-400">Fecha</p>

          <p className="mt-1 font-semibold">{data?.data.death_date}</p>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <ClipboardList className="mb-3 h-8 w-8 text-primary" />

          <p className="text-xs uppercase text-neutral-400">Servicio</p>

          <p className="mt-1 font-semibold">{data?.data.service_name}</p>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <CircleDollarSign className="mb-3 h-8 w-8 text-primary" />

          <p className="text-xs uppercase text-neutral-400">Total</p>

          <p className="mt-1 font-semibold">{data?.data.price}</p>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5">
          <FileText className="mb-3 h-8 w-8 text-primary" />

          <p className="text-xs uppercase text-neutral-400">Folio</p>

          <p className="mt-1 font-semibold">{data?.data.folio}</p>
        </div>
      </div>

      {/* Contenido */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Propietario */}
        <section className="rounded-2xl border border-neutral-200 bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <User className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-bold">Propietario</h2>
          </div>

          <div className="space-y-5">
            <div>
              <p className="text-sm text-neutral-400">Nombre</p>

              <p className="font-medium">{data?.data.user_name}</p>
            </div>

            <div>
              <p className="text-sm text-neutral-400">Correo</p>

              <p className="font-medium">{data?.data.email}</p>
            </div>

            <div>
              <p className="text-sm text-neutral-400">Teléfono</p>

              <div className="flex items-center gap-2 font-medium">
                <Phone className="h-4 w-4 text-primary" />
                {data?.data.phone}
              </div>
            </div>

            <div>
              <p className="text-sm text-neutral-400">Dirección</p>

              <p className="font-medium">{data?.data.address}</p>
            </div>
          </div>
        </section>

        {/* Mascota */}
        <section className="rounded-2xl border border-neutral-200 bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <PawPrint className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-bold">Mascota</h2>
          </div>

          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 p-3">
                <Dog className="h-6 w-6 text-primary" />
              </div>

              <div>
                <h3 className="text-lg font-semibold">{data?.data.pet_name}</h3>

                <p className="text-sm text-neutral-500">{data?.data.breed}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-neutral-400">Especie</p>

                <p>{data?.data.species}</p>
              </div>

              <div>
                <p className="text-sm text-neutral-400">Sexo</p>

                <p>{data?.data.sex}</p>
              </div>

              <div>
                <p className="text-sm text-neutral-400">Edad</p>

                <p>{data?.data.age}</p>
              </div>

              <div>
                <p className="text-sm text-neutral-400">Peso</p>

                <p>{data?.data.weight}</p>
              </div>

              <div>
                <p className="text-sm text-neutral-400">Color</p>

                <p>{data?.data.color}</p>
              </div>
            </div>

            <div>
              <p className="text-sm text-neutral-400">Observaciones</p>

              <div className="mt-2 rounded-xl bg-neutral-50 p-4 text-sm text-neutral-700">
                {data?.data.observation}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Timeline */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-6">
        <h2 className="mb-6 text-xl font-bold">Historial de la orden</h2>

        <div className="space-y-6 border-l-2 border-primary/20 pl-6">
          <div className="relative">
            <span className="absolute -left-8 top-1 h-3 w-3 rounded-full bg-primary"></span>

            <h3 className="font-semibold">Solicitud creada</h3>

            <p className="text-sm text-neutral-500">10 Julio 2026 · 09:14 AM</p>
          </div>

          <div className="relative">
            <span className="absolute -left-8 top-1 h-3 w-3 rounded-full bg-primary"></span>

            <h3 className="font-semibold">Pago confirmado</h3>

            <p className="text-sm text-neutral-500">10 Julio 2026 · 10:42 AM</p>
          </div>

          <div className="relative">
            <span className="absolute -left-8 top-1 h-3 w-3 rounded-full bg-primary"></span>

            <h3 className="font-semibold">Servicio en proceso</h3>

            <p className="text-sm text-neutral-500">10 Julio 2026 · 01:18 PM</p>
          </div>
        </div>
      </section>
    </div>
  );
}
