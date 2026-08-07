"use client";

import { use, useEffect, useState } from "react";
import {
  FileText,
  User,
  Mail,
  Phone,
  MapPin,
  PawPrint,
  Activity,
  Truck,
  HeartCrack,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { EditOrder, FolioOrder, Order } from "@/api/orden.route";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function Page({ params }: PageProps) {
  const { slug } = use(params);

  const [order, setOrder] = useState<Order | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);
  const [edit, setEdit] = useState({
    status: "",
  });

  useEffect(() => {
    async function loadOrder() {
      try {
        setIsLoading(true);
        setHasError(false);
        const res = await FolioOrder(slug);
        setOrder(res);
      } catch (error) {
        console.error("Error fetching order:", error);
        setHasError(true);
      } finally {
        setIsLoading(false);
      }
    }

    if (slug) {
      loadOrder();
    }
  }, [slug]);

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      pending: "bg-amber-50 text-amber-700 ring-amber-600/10",
      in_progress: "bg-blue-50 text-blue-700 ring-blue-600/10",
      completed: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
      cancelled: "bg-rose-50 text-rose-700 ring-rose-600/10",
    };

    const labels: Record<string, string> = {
      pending: "Pendiente",
      in_progress: "En Proceso",
      completed: "Completado",
      cancelled: "Cancelado",
    };

    return (
      <span
        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${
          styles[status] || styles.pendiente
        }`}
      >
        {labels[status] || "Desconocido"}
      </span>
    );
  };

  const handleEdit = async () => {
    try {
      setIsLoading(true);
      setHasError(false);
      await EditOrder(slug, edit);
      setOrder((prevOrder) =>
        prevOrder
          ? {
              ...prevOrder,
              data: {
                ...prevOrder.data,
                status: edit.status,
              },
            }
          : prevOrder,
      );
    } catch (error) {
      console.error("Error fetching order:", error);
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main>
      {/* Encabezado */}
      <div className="mb-8 border-b border-slate-100 pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Mi Orden #{order?.data.folio}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Monitorea el estado de tus solicitudes, detalles de servicios
          funerarios y recolecciones.
        </p>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex flex-col items-center justify-center py-16 text-slate-500">
          <Loader2 className="h-8 w-8 animate-spin text-emerald-600 mb-3" />
          <p className="text-sm font-medium">
            Cargando detalles de la orden...
          </p>
        </div>
      )}

      {/* Error State */}
      {!isLoading && hasError && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-6 text-center text-rose-700">
          <AlertCircle className="h-8 w-8 mx-auto mb-2 text-rose-600" />
          <h3 className="text-base font-bold">Error al cargar la orden</h3>
          <p className="text-sm mt-1 text-rose-600">
            No se pudo obtener la información para el folio{" "}
            <strong>{slug}</strong>. Intenta de nuevo más tarde.
          </p>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !hasError && !order && (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center text-slate-500">
          <p className="text-sm font-medium">
            No se encontró ninguna orden con el folio proporcionado.
          </p>
        </div>
      )}

      {!isLoading && !hasError && order && (
        <div className="mb-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 bg-gradient-to-r from-emerald-50 to-white px-6 py-4">
            <h3 className="text-base font-semibold text-slate-900">
              Estado de la orden
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Actualiza el estado actual de la orden.
            </p>
          </div>

          <div className="flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex-1">
              <label
                htmlFor="status"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Nuevo estado
              </label>
            </div>

            <select
              id="status"
              onChange={(e) =>
                setEdit({
                  status: e.target.value,
                })
              }
              className="w-full max-w-xs rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-800 shadow-sm outline-none transition-all duration-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            >
              <option value="pending">Pendiente</option>
              <option value="in_progress">En proceso</option>
              <option value="completed">Completado</option>
              <option value="cancelled">Cancelado</option>
            </select>

            <button
              type="button"
              onClick={() => handleEdit()}
              className="inline-flex items-center justify-center rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-200"
            >
              Editar estatus
            </button>
          </div>
        </div>
      )}

      {/* Detalle de la Orden */}
      {!isLoading && !hasError && order && (
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
          {/* Barra superior de estado y Folio */}
          <div className="bg-slate-50 px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Folio de Servicio
                </span>
                <h2 className="text-sm font-bold text-slate-800">
                  {order.data.folio}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {getStatusBadge(order.data.status)}
              <span className="text-xl font-black text-slate-900">
                ${order.data.price?.toFixed(2) ?? "0.00"}
              </span>
            </div>
          </div>

          {/* Cuerpo de la Orden */}
          <div className="p-6 sm:p-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Bloque Izquierdo: Datos del Titular y Mascota */}
            <div className="space-y-6">
              {/* Subsección: Mascota */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                  <PawPrint className="h-4 w-4 text-emerald-600" /> Datos de la
                  Mascota
                </h3>
                <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-4 space-y-2.5">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-500">Nombre:</span>
                    <span className="font-bold text-slate-800">
                      {order.data.pet_name}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-500">
                      Especie / Raza:
                    </span>
                    <span className="text-slate-700">
                      {order.data.species} • {order.data.breed}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-500">
                      Edad / Sexo / Peso:
                    </span>
                    <span className="text-slate-700">
                      {order.data.age} años • {order.data.sex} •{" "}
                      {order.data.weight} kg
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-500">Color:</span>
                    <span className="text-slate-700">{order.data.color}</span>
                  </div>
                  {order.data.death_date && (
                    <div className="flex justify-between text-sm items-center pt-1.5 border-t border-slate-200/60 text-rose-700 font-medium">
                      <span className="flex items-center gap-1">
                        <HeartCrack className="h-3.5 w-3.5" /> Fecha del deceso:
                      </span>
                      <span>{order.data.death_date}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Subsección: Contacto del Cliente */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                  <User className="h-4 w-4 text-emerald-600" /> Información del
                  Solicitante
                </h3>
                <div className="space-y-2.5 pl-1">
                  <div className="flex items-center gap-2.5 text-sm text-slate-700">
                    <User className="h-4 w-4 text-slate-400 shrink-0" />
                    <span className="font-semibold">
                      {order.data.user_name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm text-slate-600">
                    <Mail className="h-4 w-4 text-slate-400 shrink-0" />
                    <span>{order.data.email}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm text-slate-600">
                    <Phone className="h-4 w-4 text-slate-400 shrink-0" />
                    <span>{order.data.phone}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bloque Derecho: Servicio y Logística */}
            <div className="space-y-6">
              {/* Subsección: Detalles del Servicio */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                  <Activity className="h-4 w-4 text-emerald-600" /> Servicio
                  Contratado
                </h3>
                <div className="rounded-xl border border-emerald-100 bg-emerald-50/20 p-4">
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-wide">
                    Plan Elegido
                  </span>
                  <p className="text-base font-bold text-slate-800 mt-0.5">
                    {order.data.service_name}
                  </p>
                </div>
              </div>

              {/* Subsección: Recogida / Logística */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                  <Truck className="h-4 w-4 text-emerald-600" /> Logística de
                  Traslado
                </h3>
                {order.data.pickup_required ? (
                  <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-4 space-y-2">
                    <div className="inline-flex items-center gap-1 rounded bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
                      Recogida a domicilio solicitada
                    </div>
                    <div className="flex items-start gap-2 text-sm text-slate-600 mt-2">
                      <MapPin className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                      <span>{order.data.pickup_address}</span>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-slate-200 p-4 text-center text-sm text-slate-400">
                    El cliente trasladará a la mascota por sus propios medios.
                  </div>
                )}
              </div>

              {/* Observaciones adicionales */}
              {order.data.observation && (
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Notas y Observaciones
                  </h3>
                  <p className="text-sm bg-slate-50 text-slate-600 p-3 rounded-xl border border-slate-100 italic">
                    &quot;{order.data.observation}&quot;
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Botonera de Acción rápida inferior */}
          <div className="bg-slate-50/50 px-6 py-3.5 flex items-center justify-end gap-3 border-t border-slate-100">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700 shadow-sm transition-all duration-200 hover:border-emerald-300 hover:bg-emerald-100 hover:text-emerald-800"
            >
              Descargar Ticket Digital
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
