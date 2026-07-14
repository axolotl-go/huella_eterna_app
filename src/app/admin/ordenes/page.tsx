"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Eye,
  PlusCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import { ViewOrder } from "@/api/orden.route";

interface Orders {
  id: string;
  pet_name: string;
  service_name: string;
  folio: string;
  status: string;
  date: string;
}

export default function Page() {
  const [data, setData] = useState<Orders[]>([]);

  useEffect(() => {
    async function View() {
      const res = await ViewOrder();
      setData(Array.isArray(res) ? res : res ? [res] : []);
    }

    View();
  }, []);

  const statusColor = (status: string) => {
    switch (status) {
      case "Pendiente":
        return "bg-yellow-100 text-yellow-700";

      case "En proceso":
        return "bg-blue-100 text-blue-700";

      case "Finalizado":
        return "bg-green-100 text-green-700";

      default:
        return "bg-neutral-100 text-neutral-700";
    }
  };

  return (
    <div className="mx-auto max-w-7xl">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Mis solicitudes
          </p>

          <h1 className="mt-1 text-3xl font-bold text-neutral-900">
            Historial de solicitudes
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            Consulta el estado de todas tus solicitudes de cremación.
          </p>
        </div>

        <Link
          href="/order"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
        >
          <PlusCircle className="h-5 w-5" />
          Nueva solicitud
        </Link>
      </div>

      {/* Lista */}
      <div className="space-y-5">
        {data.map((order, index) => (
          <div
            key={index}
            className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-lg font-bold text-neutral-900">
                    {order.pet_name}
                  </h2>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColor(
                      order.status,
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="grid gap-2 text-sm text-neutral-500 sm:grid-cols-2">
                  <div>
                    <span className="font-semibold text-neutral-700">
                      Folio:
                    </span>
                    {order.folio}
                  </div>

                  <div>
                    <span className="font-semibold text-neutral-700">
                      Servicio:
                    </span>{" "}
                    {order.service_name}
                  </div>
                </div>

                <div className="flex items-center gap-5 text-sm text-neutral-500">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4" />
                    {order.date}
                  </div>

                  {/* <div className="flex items-center gap-2">
                    <Clock3 className="h-4 w-4" />
                    Última actualización hoy
                  </div> */}
                </div>
              </div>

              <div className="flex gap-3">
                <Link
                  href={`ordenes/${order.folio}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-700 transition hover:border-primary hover:text-primary"
                >
                  <Eye className="h-4 w-4" />
                  Ver detalles
                </Link>

                <Link
                  href={`ordenes/${order.folio}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary/90"
                >
                  Abrir
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Estado vacío */}
      {data.length === 0 && (
        <div className="rounded-2xl border border-dashed border-neutral-300 py-20 text-center">
          <h2 className="text-xl font-bold text-neutral-900">
            No tienes solicitudes
          </h2>

          <p className="mt-2 text-neutral-500">
            Cuando registres una solicitud aparecerá en este apartado.
          </p>

          <Link
            href="/order"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white"
          >
            <PlusCircle className="h-5 w-5" />
            Crear primera solicitud
          </Link>
        </div>
      )}
    </div>
  );
}
