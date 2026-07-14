"use client";

import { Plus, Save, Trash2, DollarSign, Package } from "lucide-react";

export default function Page() {
  const services = [
    {
      id: 1,
      name: "Composta",
      description: "Haz que tus mascotas sigan en la naturaleza.",
      price: 10,
    },
    {
      id: 2,
      name: "Cremación Individual",
      description: "Entrega individual de cenizas.",
      price: 2500,
    },
    {
      id: 3,
      name: "Cremación Comunitaria",
      description: "Servicio compartido.",
      price: 1500,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Administración
          </p>

          <h1 className="mt-1 text-3xl font-bold">Servicios</h1>

          <p className="mt-2 text-sm text-neutral-500">
            Administra los servicios disponibles para los clientes.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-white hover:bg-primary/90">
          <Plus className="h-5 w-5" />
          Nuevo servicio
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {services.map((service) => (
          <div
            key={service.id}
            className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-primary/10 p-3">
                <Package className="h-6 w-6 text-primary" />
              </div>

              <div>
                <h2 className="font-bold text-lg">{service.name}</h2>

                <p className="text-sm text-neutral-500">Servicio disponible</p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium">Nombre</label>

                <input
                  defaultValue={service.name}
                  className="w-full rounded-xl border border-neutral-200 px-4 py-3 focus:border-primary outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Descripción
                </label>

                <textarea
                  rows={3}
                  defaultValue={service.description}
                  className="w-full resize-none rounded-xl border border-neutral-200 px-4 py-3 focus:border-primary outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">Precio</label>

                <div className="relative">
                  <DollarSign className="absolute left-4 top-3.5 h-5 w-5 text-neutral-400" />

                  <input
                    type="number"
                    defaultValue={service.price}
                    className="w-full rounded-xl border border-neutral-200 py-3 pl-11 pr-4 focus:border-primary outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-between">
              <button className="rounded-xl border border-red-200 px-4 py-2 text-red-600 hover:bg-red-50">
                <Trash2 className="h-5 w-5" />
              </button>

              <button className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2 text-white font-medium hover:bg-primary/90">
                <Save className="h-4 w-4" />
                Guardar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
