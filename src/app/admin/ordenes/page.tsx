"use client";

import Link from "next/link";
import {
  Clock,
  Eye,
  FileText,
  PlusCircle,
  Search,
  Truck,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ViewOrder } from "@/api/orden.route";

export interface Order {
  folio: string;
  status: string;
  user_name: string;
  pet_name: string;
  species: string;
  service_name: string;
  price: number;
  pickup_required: boolean;
  death_date: string;
}

export default function Page() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadOrders() {
      try {
        const res = await ViewOrder();
        // @ts-expect-error res
        setOrders(Array.isArray(res) ? res : res ? [res] : []);
      } catch (err) {
        console.error("Error al cargar órdenes:", err);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, []);

  // Filtro dinámico por Folio, Cliente, Mascota o Servicio
  const filteredOrders = useMemo(() => {
    const value = search.toLowerCase().trim();
    if (!value) return orders;

    return orders.filter(
      (order) =>
        order.folio.toLowerCase().includes(value) ||
        order.user_name.toLowerCase().includes(value) ||
        order.pet_name.toLowerCase().includes(value) ||
        order.service_name.toLowerCase().includes(value) ||
        order.species.toLowerCase().includes(value),
    );
  }, [orders, search]);

  // Formateadores
  function formatDate(dateString: string) {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("es-MX", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  function formatCurrency(amount: number) {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(amount);
  }

  const getStatusBadge = (status: string) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-amber-100 text-amber-800 border-amber-200";
      case "en proceso":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "finalizado":
      case "completado":
        return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "cancelado":
        return "bg-rose-100 text-rose-800 border-rose-200";
      default:
        return "bg-neutral-100 text-neutral-700 border-neutral-200";
    }
  };

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Administración
          </p>
          <h1 className="mt-1 text-3xl font-bold text-neutral-900">
            Órdenes de Servicio
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Gestiona el estado y seguimiento de todas las solicitudes.
          </p>
        </div>

        <Link
          href="/order"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
        >
          <PlusCircle className="h-5 w-5" />
          Nueva solicitud
        </Link>
      </div>

      {/* Tarjetas de Métricas */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                Total Órdenes
              </p>
              <h2 className="mt-2 text-3xl font-bold text-neutral-900">
                {orders.length}
              </h2>
            </div>
            <div className="rounded-xl bg-primary/10 p-3">
              <FileText className="h-6 w-6 text-primary" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                Pendientes
              </p>
              <h2 className="mt-2 text-3xl font-bold text-amber-600">
                {
                  orders.filter((o) => o.status?.toLowerCase() === "pending")
                    .length
                }
              </h2>
            </div>
            <div className="rounded-xl bg-amber-50 p-3">
              <Clock className="h-6 w-6 text-amber-600" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                En Proceso
              </p>
              <h2 className="mt-2 text-3xl font-bold text-blue-600">
                {
                  orders.filter((o) => o.status?.toLowerCase() === "en proceso")
                    .length
                }
              </h2>
            </div>
            <div className="rounded-xl bg-blue-50 p-3">
              <AlertCircle className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                Finalizadas
              </p>
              <h2 className="mt-2 text-3xl font-bold text-emerald-600">
                {
                  orders.filter((o) =>
                    ["finalizado", "completado"].includes(
                      o.status?.toLowerCase(),
                    ),
                  ).length
                }
              </h2>
            </div>
            <div className="rounded-xl bg-emerald-50 p-3">
              <CheckCircle2 className="h-6 w-6 text-emerald-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Bar de Búsqueda */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <div className="relative max-w-md">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-neutral-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por folio, cliente, mascota o servicio..."
            className="w-full rounded-xl border border-neutral-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      {/* Tabla de Órdenes */}
      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-neutral-200 text-left text-sm">
            <thead className="bg-neutral-50 font-semibold uppercase tracking-wider text-neutral-500">
              <tr>
                <th className="px-6 py-4">Folio / Cliente</th>
                <th className="px-6 py-4">Mascota</th>
                <th className="px-6 py-4">Servicio</th>
                <th className="px-6 py-4">Recolección</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4 text-right">Precio</th>
                <th className="px-6 py-4 text-right">Acciones</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-neutral-100 bg-white">
              {/* Skeleton Loading */}
              {loading &&
                [...Array(5)].map((_, index) => (
                  <tr key={index}>
                    <td colSpan={8} className="px-6 py-4">
                      <div className="h-5 w-full animate-pulse rounded bg-neutral-100" />
                    </td>
                  </tr>
                ))}

              {/* Lista de Datos */}
              {!loading &&
                filteredOrders.map((order) => (
                  <tr
                    key={order.folio}
                    className="transition hover:bg-neutral-50/80"
                  >
                    {/* Folio y Cliente */}
                    <td className="px-6 py-4">
                      <div className="font-semibold text-neutral-900">
                        #{order.folio}
                      </div>
                      <div className="text-xs text-neutral-500">
                        {order.user_name}
                      </div>
                    </td>

                    {/* Mascota y Especie */}
                    <td className="px-6 py-4">
                      <div className="font-medium text-neutral-800">
                        {order.pet_name}
                      </div>
                      <div className="text-xs text-neutral-400 capitalize">
                        {order.species}
                      </div>
                    </td>

                    {/* Servicio */}
                    <td className="px-6 py-4 text-neutral-700 font-medium">
                      {order.service_name}
                    </td>

                    {/* Indicador de Recolección */}
                    <td className="px-6 py-4">
                      {order.pickup_required ? (
                        <span className="inline-flex items-center gap-1.5 rounded-lg p-1.5 bg-amber-50 text-xs font-medium text-amber-700 border border-amber-200">
                          <Truck className="h-3.5 w-3.5" />
                          Requerida
                        </span>
                      ) : (
                        <span className="inline-flex items-center  rounded-lg p-1.5 bg-neutral-100 text-xs font-medium text-neutral-600">
                          En clínica
                        </span>
                      )}
                    </td>

                    {/* Estado */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center rounded-lg p-1.5 border text-xs font-semibold ${getStatusBadge(
                          order.status,
                        )}`}
                      >
                        {order.status}
                      </span>
                    </td>

                    {/* Precio */}
                    <td className="px-6 py-4 text-right font-semibold text-neutral-900">
                      {formatCurrency(order.price)}
                    </td>

                    {/* Acciones */}
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/ordenes/${order.folio}`}
                          className="rounded-lg p-2 text-neutral-500 transition hover:bg-neutral-100 hover:text-primary"
                          title="Ver detalles"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}

              {/* Estado Vacío */}
              {!loading && filteredOrders.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="py-12 text-center text-neutral-500"
                  >
                    <FileText className="mx-auto h-8 w-8 text-neutral-300" />
                    <p className="mt-2 font-medium">
                      No se encontraron órdenes registrados.
                    </p>
                    {search && (
                      <p className="text-xs text-neutral-400 mt-1">
                        Prueba ajustando los términos de búsqueda.
                      </p>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
