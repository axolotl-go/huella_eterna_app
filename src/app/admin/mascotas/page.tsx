"use client";

import Link from "next/link";
import {
  PlusCircle,
  Search,
  PawPrint,
  Eye,
  Pencil,
  History,
} from "lucide-react";

export default function Page() {
  // Datos de ejemplo
  const pets = [
    {
      id: 1,
      name: "Max",
      species: "Perro",
      breed: "Labrador Retriever",
      sex: "Macho",
      age: "8 años",
      weight: "31.4 kg",
      owner: "Juan Pérez",
    },
    {
      id: 2,
      name: "Luna",
      species: "Gato",
      breed: "Siamés",
      sex: "Hembra",
      age: "5 años",
      weight: "4.2 kg",
      owner: "María González",
    },
    {
      id: 3,
      name: "Rocky",
      species: "Perro",
      breed: "Pastor Alemán",
      sex: "Macho",
      age: "11 años",
      weight: "38 kg",
      owner: "Carlos Torres",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Administración
          </p>

          <h1 className="mt-1 text-3xl font-bold text-neutral-900">Mascotas</h1>

          <p className="mt-2 text-sm text-neutral-500">
            Administra todas las mascotas registradas en el sistema.
          </p>
        </div>

        <Link
          href="/admin/pets/new"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
        >
          <PlusCircle className="h-5 w-5" />
          Nueva mascota
        </Link>
      </div>

      {/* Buscador */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-5">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />

          <input
            type="text"
            placeholder="Buscar por nombre, propietario o raza..."
            className="w-full rounded-xl border border-neutral-200 py-3 pl-12 pr-4 outline-none transition focus:border-primary"
          />
        </div>
      </div>

      {/* Tarjetas */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {pets.map((pet) => (
          <div
            key={pet.id}
            className="rounded-2xl border border-neutral-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-primary/10 p-3">
                  <PawPrint className="h-6 w-6 text-primary" />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-neutral-900">
                    {pet.name}
                  </h2>

                  <p className="text-sm text-neutral-500">{pet.breed}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-y-3 text-sm">
              <div>
                <p className="text-neutral-400">Especie</p>
                <p className="font-medium">{pet.species}</p>
              </div>

              <div>
                <p className="text-neutral-400">Sexo</p>
                <p className="font-medium">{pet.sex}</p>
              </div>

              <div>
                <p className="text-neutral-400">Edad</p>
                <p className="font-medium">{pet.age}</p>
              </div>

              <div>
                <p className="text-neutral-400">Peso</p>
                <p className="font-medium">{pet.weight}</p>
              </div>
            </div>

            <div className="mt-6 border-t border-neutral-100 pt-4">
              <p className="text-xs uppercase tracking-wide text-neutral-400">
                Propietario
              </p>

              <p className="font-medium text-neutral-800">{pet.owner}</p>
            </div>

            <div className="mt-6 flex gap-2">
              <Link
                href={`/admin/pets/${pet.id}`}
                className="flex-1 rounded-xl border border-neutral-200 py-2 text-center text-sm font-medium transition hover:border-primary hover:text-primary"
              >
                <Eye className="mx-auto h-5 w-5" />
              </Link>

              <Link
                href={`/admin/pets/${pet.id}/edit`}
                className="flex-1 rounded-xl border border-neutral-200 py-2 text-center text-sm font-medium transition hover:border-primary hover:text-primary"
              >
                <Pencil className="mx-auto h-5 w-5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
