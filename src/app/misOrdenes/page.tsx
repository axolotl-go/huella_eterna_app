"use client";

import { useEffect, useState } from "react";
import {
  FileText,
  User,
  HeartCrack,
  Loader2,
  PackageOpen,
  AlertTriangle,
} from "lucide-react";
import Link from "next/link";
import { MeOrders, OrderUserResponse, OrderProfile } from "@/api/orden.route";

export default function Page() {
  const [profile, setProfile] = useState<OrderUserResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadOrders() {
      try {
        setIsLoading(true);
        setError(null);
        const res = await MeOrders();
        setProfile(res);
      } catch (err) {
        console.error("Error al cargar las órdenes:", err);
        setError("No pudimos cargar tus órdenes. Intenta de nuevo más tarde.");
      } finally {
        setIsLoading(false);
      }
    }

    loadOrders();
  }, []);

  const getStatusBadge = (status: string) => {
    const key = status?.toLowerCase().trim();

    const styles: Record<string, string> = {
      pending: "bg-amber-50 text-amber-700 ring-amber-600/10",
      pendiente: "bg-amber-50 text-amber-700 ring-amber-600/10",
      in_progress: "bg-blue-50 text-blue-700 ring-blue-600/10",
      en_proceso: "bg-blue-50 text-blue-700 ring-blue-600/10",
      completed: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
      completado: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
      cancelled: "bg-rose-50 text-rose-700 ring-rose-600/10",
      canceled: "bg-rose-50 text-rose-700 ring-rose-600/10",
      cancelado: "bg-rose-50 text-rose-700 ring-rose-600/10",
    };

    const labels: Record<string, string> = {
      pending: "Pendiente",
      pendiente: "Pendiente",
      in_progress: "En Proceso",
      en_proceso: "En Proceso",
      completed: "Completado",
      completado: "Completado",
      cancelled: "Cancelado",
      canceled: "Cancelado",
      cancelado: "Cancelado",
    };

    return (
      <span
        className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${
          styles[key] || "bg-slate-50 text-slate-600 ring-slate-500/10"
        }`}
      >
        {labels[key] || status || "Desconocido"}
      </span>
    );
  };

  const orders: OrderProfile[] = profile?.orders ?? [];

  const formatDate = (value: string | null) => {
    if (!value) return null;
    const date = new Date(value);
    if (isNaN(date.getTime())) return value;
    return date.toLocaleDateString("es-MX", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <main>
      {/* Encabezado */}
      <div className="mb-6 border-b border-slate-200 pb-4 flex flex-wrap justify-between items-end gap-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Mis Órdenes
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Monitorea el estado de tus solicitudes y servicios contratados.
          </p>
        </div>
        {!isLoading && !error && (
          <div className="text-xs text-slate-400 font-medium">
            {orders.length}{" "}
            {orders.length === 1 ? "orden encontrada" : "órdenes encontradas"}
          </div>
        )}
      </div>

      {/* Estado de Carga */}
      {isLoading && (
        <div className="flex flex-col items-center justify-center py-12 text-slate-500">
          <Loader2 className="h-7 w-7 animate-spin text-emerald-600 mb-2" />
          <p className="text-xs">Cargando tus órdenes...</p>
        </div>
      )}

      {/* Estado de Error */}
      {!isLoading && error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-8 text-center text-rose-700">
          <AlertTriangle className="h-8 w-8 mx-auto mb-2" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Estado Vacío */}
      {!isLoading && !error && orders.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center text-slate-500 bg-slate-50/50">
          <PackageOpen className="h-8 w-8 mx-auto text-slate-400 mb-2" />
          <p className="text-sm font-medium text-slate-700">
            No tienes órdenes registradas
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Tus solicitudes aparecerán aquí una vez que contrates un servicio.
          </p>
        </div>
      )}

      {/* Listado Compacto de Órdenes */}
      {!isLoading && !error && orders.length > 0 && (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.folio}
              className="rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-slate-300 overflow-hidden"
            >
              {/* FILA PRINCIPAL: Información Clave */}
              <div className="p-4 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 bg-slate-50/50">
                {/* Folio */}
                <div className="flex items-center gap-3 min-w-40">
                  <div className="rounded-lg bg-emerald-50 p-1.5 text-emerald-600 shrink-0">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      Folio
                    </span>
                    <h2 className="text-sm font-bold text-slate-800">
                      {order.folio}
                    </h2>
                  </div>
                </div>

                {/* Mascota y Servicio */}
                <div className="flex-1 min-w-60 grid grid-cols-2 gap-2 sm:gap-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      Mascota
                    </span>
                    <p className="text-xs font-semibold text-slate-700 truncate">
                      {order.pet_name}{" "}
                      <span className="text-slate-400 font-normal">
                        ({order.species})
                      </span>
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      Servicio
                    </span>
                    <p
                      className={`text-xs font-medium truncate ${
                        order.service_name
                          ? "text-slate-700"
                          : "text-slate-400 italic"
                      }`}
                    >
                      {order.service_name || "Sin servicio asignado"}
                    </p>
                  </div>
                </div>

                {/* Costo y Estado */}
                <div className="flex items-center gap-4 shrink-0 justify-between sm:justify-end w-full sm:w-auto border-t sm:border-t-0 pt-2 sm:pt-0">
                  <div className="text-right">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                      Costo
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      ${order.price?.toFixed(2) ?? "0.00"}
                    </span>
                  </div>
                  <div className="flex flex-col items-end gap-0.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block sm:hidden">
                      Estado
                    </span>
                    {getStatusBadge(order.status)}
                  </div>
                </div>
              </div>

              {/* DETALLES SECUNDARIOS */}
              <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs border-b border-slate-100 bg-white">
                {/* Solicitante */}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <User className="h-3 w-3 text-emerald-600" /> Solicitante
                  </span>
                  <p className="text-slate-700 font-medium truncate mt-0.5">
                    {profile?.name ?? "—"}
                  </p>
                </div>

                {/* Fecha de Creación */}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Fecha de Registro
                  </span>
                  <p className="text-slate-700 font-medium mt-0.5">
                    {order.creation_date}
                  </p>
                </div>

                {/* Recolección / Deceso */}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Logística & Notas
                  </span>
                  <div className="flex flex-wrap items-center gap-2 mt-0.5">
                    <span className="text-slate-600">
                      {order.pickup_required
                        ? "Recogida a domicilio"
                        : "Entrega directa"}
                    </span>
                    {order.death_date && (
                      <span className="text-rose-600 font-medium flex items-center gap-1">
                        • <HeartCrack className="h-3 w-3 inline" />{" "}
                        {formatDate(order.death_date)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* ACCIONES INFERIORES */}
              <div className="px-4 py-2 flex items-center justify-end gap-2 bg-slate-50">
                <Link
                  href={`/misOrdenes/${order.folio}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 shadow-sm transition-all duration-200 hover:border-emerald-300 hover:bg-emerald-100 hover:text-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
                >
                  Ver Orden
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
