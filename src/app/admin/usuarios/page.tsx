"use client";

import Link from "next/link";
import { Eye, Pencil, Search, UserPlus, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { GetUsers, User } from "@/api/user.admin";

export default function Page() {
  const [clients, setClients] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function Load() {
      try {
        const res = await GetUsers();
        setClients(res.user);
      } catch (err) {
        console.error(err);
        setClients([]);
      } finally {
        setLoading(false);
      }
    }

    Load();
  }, []);

  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      const value = search.toLowerCase();

      return (
        client.name.toLowerCase().includes(value) ||
        client.email.toLowerCase().includes(value) ||
        client.phone.toLowerCase().includes(value)
      );
    });
  }, [clients, search]);

  function FormatDate(date: string) {
    return new Date(date).toLocaleDateString("es-MX", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Administración
          </p>

          <h1 className="mt-1 text-3xl font-bold text-neutral-900">Clientes</h1>

          <p className="mt-2 text-sm text-neutral-500">
            Administra todas las cuentas registradas.
          </p>
        </div>

        <Link
          href="/admin/usuarios/crear"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white hover:opacity-90"
        >
          <UserPlus className="h-4 w-4" />
          Nuevo cliente
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-neutral-200 bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-neutral-500">Clientes registrados</p>

              <h2 className="mt-2 text-3xl font-bold">{clients.length}</h2>
            </div>

            <div className="rounded-xl bg-primary/10 p-3">
              <Users className="h-6 w-6 text-primary" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-6">
          <p className="text-sm text-neutral-500">Administradores</p>

          <h2 className="mt-2 text-3xl font-bold">
            {clients.filter((c) => c.role === "admin").length}
          </h2>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-6">
          <p className="text-sm text-neutral-500">Usuarios</p>

          <h2 className="mt-2 text-3xl font-bold">
            {clients.filter((c) => c.role !== "admin").length}
          </h2>
        </div>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white p-4">
        <div className="relative max-w-lg">
          <Search className="absolute left-3 top-3 h-4 w-4 text-neutral-400" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nombre, correo o teléfono..."
            className="w-full rounded-xl border border-neutral-200 py-2.5 pl-10 pr-4 outline-none focus:border-primary"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="border-b border-neutral-200 bg-neutral-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase">
                  Cliente
                </th>

                <th className="px-6 py-4 text-left text-xs font-semibold uppercase">
                  Teléfono
                </th>

                <th className="px-6 py-4 text-left text-xs font-semibold uppercase">
                  Rol
                </th>

                <th className="px-6 py-4 text-left text-xs font-semibold uppercase">
                  Registro
                </th>

                <th className="px-6 py-4 text-right text-xs font-semibold uppercase">
                  Acciones
                </th>
              </tr>
            </thead>

            <tbody>
              {loading &&
                [...Array(5)].map((_, index) => (
                  <tr key={index}>
                    <td colSpan={5} className="px-6 py-5">
                      <div className="h-5 w-full animate-pulse rounded bg-neutral-200" />
                    </td>
                  </tr>
                ))}

              {!loading &&
                filteredClients.map((client) => (
                  <tr
                    key={client.ID}
                    className="border-b border-neutral-100 hover:bg-neutral-50"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div>
                          <p className="font-semibold">{client.name}</p>

                          <p className="text-sm text-neutral-500">
                            {client.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">{client.phone}</td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          client.role === "admin"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-neutral-200 text-neutral-700"
                        }`}
                      >
                        {client.role}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      {FormatDate(client.CreatedAt)}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/admin/usuarios/${client.ID}`}
                          className="rounded-lg hover:bg-green-100 p-2 hover:border hover:border-emerald-300"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}

              {!loading && filteredClients.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="py-10 text-center text-neutral-500"
                  >
                    No hay clientes registrados.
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
