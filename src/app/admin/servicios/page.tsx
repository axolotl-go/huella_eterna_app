"use client";

import {
  CreateService,
  DeleteService,
  EditServices,
  GetServices,
  Service,
} from "@/api/services.route";
import {
  FileText,
  Search,
  PlusCircle,
  Pencil,
  Check,
  X,
  DollarSign,
  MinusCircle,
  TriangleAlert,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Page() {
  const router = useRouter();

  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: 0,
  });

  const [isDelete, setIsDelete] = useState(false);
  const [isDeleteData, setIsDeleteData] = useState({
    ID: 0,
  });

  const [globalError, setGlobalError] = useState("");

  async function loadServices() {
    setLoading(true);
    try {
      const res = await GetServices();
      setServices(res || []);
    } catch (err) {
      setGlobalError("Error al cargar los servicios");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const load = async () => {
      setLoading(true);

      try {
        const res = await GetServices();
        setServices(res || []);
      } catch (err) {
        setGlobalError("Error al cargar los servicios");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Omit<Service, "id">>({
    name: "",
    description: "",
    price: 0,
  });

  function formatCurrency(amount: number) {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
      maximumFractionDigits: 0,
    }).format(amount);
  }

  const avgPrice = services.length
    ? services.reduce((acc, curr) => acc + (curr.price ?? 0), 0) /
      services.length
    : 0;

  const filteredServices = services.filter(
    (s) =>
      (s.name?.toLowerCase().includes(search.toLowerCase()) ?? false) ||
      (s.description?.toLowerCase().includes(search.toLowerCase()) ?? false),
  );

  const handleStartEdit = (service: Service) => {
    setEditingId(service.id);
    setEditForm({
      name: service.name,
      description: service.description,
      price: service.price,
    });
  };

  // Cancelar edición
  const handleCancelEdit = () => {
    setEditingId(null);
  };

  // Guardar cambios
  const handleSaveEdit = async (id: number) => {
    // Optimistic UI update
    const previousServices = [...services];
    setServices((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...editForm } : item)),
    );

    try {
      await EditServices(id, editForm);
      setEditingId(null);
    } catch {
      setServices(previousServices); // Revertir si falla
      setGlobalError("Error al editar el servicio");
    }
  };

  const Create = async () => {
    if (
      formData.name.trim() === "" ||
      formData.description.trim() === "" ||
      formData.price <= 0
    ) {
      setGlobalError("Por favor rellena toda la información");
      return;
    }

    setGlobalError("");

    try {
      await CreateService(formData);
      setIsOpen(false);
      setFormData({ name: "", description: "", price: 0 });
      await loadServices();
    } catch {
      setGlobalError("Error al generar el servicio");
    }
  };

  const handleDelete = async () => {
    if (isDeleteData.ID <= 0) {
      setGlobalError("Por favor indica el ID a eliminar");
      return;
    }

    setGlobalError("");

    try {
      await DeleteService(isDeleteData.ID);
      setIsDelete(false);
      setIsDeleteData({ ID: 0 });
      await loadServices();
    } catch {
      setGlobalError("Error al eliminar el servicio");
    }
  };

  const HanldeRefresh = () => {
    window.location.reload();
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
            Servicios
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Gestiona y actualiza los servicios de la plataforma.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90 shadow-sm"
          >
            <PlusCircle className="h-5 w-5" />
            Nuevo Servicio
          </button>

          <button
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-5 py-3 text-sm font-semibold text-neutral-700 transition hover:bg-neutral-50 shadow-sm"
            onClick={() => setIsDelete(true)}
          >
            <MinusCircle className="h-5 w-5" />
            Eliminar Servicio
          </button>
        </div>
      </div>

      {/* Tarjetas de Métricas */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                Total Servicios
              </p>
              <h2 className="mt-2 text-3xl font-bold text-neutral-900">
                {services.length}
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
                Precio Promedio
              </p>
              <h2 className="mt-2 text-3xl font-bold text-emerald-600">
                {formatCurrency(avgPrice)}
              </h2>
            </div>
            <div className="rounded-xl bg-emerald-50 p-3">
              <DollarSign className="h-6 w-6 text-emerald-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Barra de Búsqueda */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-neutral-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por nombre o descripción..."
              className="w-full rounded-xl border border-neutral-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>

          <button
            type="button"
            onClick={() => HanldeRefresh()}
            className="inline-flex h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-medium text-white transition hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            Refresh
          </button>
        </div>
      </div>

      {globalError && (
        <div className="mb-4 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {globalError}
        </div>
      )}

      {isDelete && (
        <div className="rounded-2xl border border-red-100 bg-white p-4 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-600">
              <TriangleAlert />
            </div>

            <div className="flex-1">
              <p className="mb-1 text-sm font-medium text-neutral-700">
                Eliminar Servicio
              </p>
              <p className="mb-3 text-xs text-neutral-500">
                Introduce el ID del servicio que quieres eliminar. Esta acción
                no se puede deshacer.
              </p>

              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  className="w-40 rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-700 outline-none focus:border-red-400 focus:ring-1 focus:ring-red-100"
                  placeholder="ID del servicio"
                  value={isDeleteData.ID || ""}
                  onChange={(e) =>
                    setIsDeleteData(() => ({
                      ID: Number(e.target.value),
                    }))
                  }
                />

                <button
                  onClick={handleDelete}
                  className="rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
                >
                  Eliminar
                </button>

                <button
                  onClick={() => setIsDelete(false)}
                  className="rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tabla de Servicios */}
      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-neutral-200 text-left text-sm">
            <thead className="bg-neutral-50 font-semibold uppercase tracking-wider text-neutral-500 text-xs">
              <tr>
                <th className="px-6 py-4 w-16">ID</th>
                <th className="px-6 py-4 w-1/4">Nombre</th>
                <th className="px-6 py-4">Descripción</th>
                <th className="px-6 py-4 w-36">Precio</th>
                <th className="px-6 py-4 text-right w-28">Acciones</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-neutral-100 bg-white">
              {/* Skeleton Loading */}
              {loading &&
                [...Array(3)].map((_, index) => (
                  <tr key={index}>
                    <td colSpan={5} className="px-6 py-4">
                      <div className="h-6 w-full animate-pulse rounded bg-neutral-100" />
                    </td>
                  </tr>
                ))}

              {/* Crear Nuevo Formulario en Fila */}
              {!loading && isOpen && (
                <tr className="transition hover:bg-neutral-50/80">
                  <td className="px-6 py-4 text-neutral-400 font-medium">#</td>
                  <td className="px-6 py-4">
                    <input
                      type="text"
                      value={formData.name}
                      className="w-full rounded-lg border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-900 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                    />
                  </td>
                  <td className="px-6 py-4">
                    <input
                      type="text"
                      value={formData.description}
                      className="w-full rounded-lg border border-neutral-300 px-3 py-1.5 text-sm text-neutral-700 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          description: e.target.value,
                        }))
                      }
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="relative">
                      <span className="absolute left-3 top-2 text-neutral-400">
                        $
                      </span>
                      <input
                        type="number"
                        value={formData.price || ""}
                        className="w-full rounded-lg border border-neutral-300 py-1.5 pl-7 pr-3 text-sm font-medium text-neutral-900 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            price: Number(e.target.value),
                          }))
                        }
                      />
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        title="Guardar"
                        className="rounded-lg bg-emerald-600 p-2 text-white transition hover:bg-emerald-700"
                        onClick={Create}
                      >
                        <Check className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setIsOpen(false)}
                        title="Cancelar"
                        className="rounded-lg bg-neutral-200 p-2 text-neutral-600 transition hover:bg-neutral-300"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )}

              {/* Lista de Datos */}
              {!loading &&
                filteredServices.map((service) => {
                  const isEditing = editingId === service.id;

                  return (
                    <tr
                      key={service.id}
                      className={`transition ${
                        isEditing ? "bg-amber-50/40" : "hover:bg-neutral-50/80"
                      }`}
                    >
                      <td className="px-6 py-4 font-semibold text-neutral-500">
                        #{service.id}
                      </td>

                      <td className="px-6 py-4">
                        {isEditing ? (
                          <input
                            type="text"
                            value={editForm.name}
                            onChange={(e) =>
                              setEditForm({ ...editForm, name: e.target.value })
                            }
                            className="w-full rounded-lg border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-900 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                          />
                        ) : (
                          <span className="font-semibold text-neutral-900">
                            {service.name}
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4">
                        {isEditing ? (
                          <input
                            type="text"
                            value={editForm.description}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                description: e.target.value,
                              })
                            }
                            className="w-full rounded-lg border border-neutral-300 px-3 py-1.5 text-sm text-neutral-700 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                          />
                        ) : (
                          <span className="text-neutral-600">
                            {service.description}
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4">
                        {isEditing ? (
                          <div className="relative">
                            <span className="absolute left-3 top-2 text-neutral-400">
                              $
                            </span>
                            <input
                              type="number"
                              value={editForm.price}
                              onChange={(e) =>
                                setEditForm({
                                  ...editForm,
                                  price: Number(e.target.value),
                                })
                              }
                              className="w-full rounded-lg border border-neutral-300 py-1.5 pl-7 pr-3 text-sm font-medium text-neutral-900 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                            />
                          </div>
                        ) : (
                          <span className="font-medium text-neutral-800">
                            {formatCurrency(service.price || 0)}
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4 text-right">
                        {isEditing ? (
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleSaveEdit(service.id)}
                              title="Guardar"
                              className="rounded-lg bg-emerald-600 p-2 text-white transition hover:bg-emerald-700"
                            >
                              <Check className="h-4 w-4" />
                            </button>
                            <button
                              onClick={handleCancelEdit}
                              title="Cancelar"
                              className="rounded-lg bg-neutral-200 p-2 text-neutral-600 transition hover:bg-neutral-300"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleStartEdit(service)}
                            title="Editar servicio"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:bg-neutral-100"
                          >
                            <Pencil className="h-3.5 w-3.5 text-neutral-500" />
                            Editar
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}

              {!loading && filteredServices.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-12 text-center text-neutral-400"
                  >
                    No se encontraron servicios.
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
