"use client";

import Auth from "@/lib/auth";
import Image from "next/image";
import Link from "next/link";
import { PawPrint, PlusCircle, FileText, User, Users } from "lucide-react";
import { useEffect, useState } from "react";

const CardData = [
  {
    href: "/admin/usuarios",
    label: "Clientes",
    icon: Users,
    description: "Gestiona la información de tus clientes.",
  },
  // {
  //   href: "/admin/mascotas",
  //   label: "Mascotas",
  //   icon: PawPrint,
  //   description: "Visualiza y actualiza los datos de las mascotas registradas.",
  // },
  {
    href: "/admin/ordenes",
    label: "Órdenes",
    icon: FileText,
    description: "Revisa el estado y los detalles de cada orden.",
  },
  {
    href: "/admin/servicios",
    label: "Servicios",
    icon: PlusCircle,
    description: "Administra los servicios disponibles y sus tarifas.",
  },
];

const Page = () => {
  const [name, setName] = useState<string>("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      try {
        const { name } = await Auth();
        setName(name);
      } finally {
        setLoading(false);
      }
    }

    loadUser();
  }, []);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Panel Admin
          </p>

          <h1 className="mt-1 text-3xl font-bold text-neutral-900">
            Bienvenido{loading ? "..." : `, ${name}`}
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            Administra tus solicitudes, consulta su estado y mantén actualizada
            tu información.
          </p>
        </div>

        <Link
          href="/order"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
        >
          <PlusCircle className="h-5 w-5" />
          Nueva Solicitud
        </Link>
      </div>

      {/* Acciones */}
      <div className="grid gap-6 md:grid-cols-3">
        {CardData.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className="rounded-2xl border border-neutral-200 bg-white p-6 transition hover:border-primary hover:shadow-md"
            >
              <Icon className="mb-4 h-10 w-10 text-primary" />

              <h2 className="font-semibold text-neutral-900">{card.label}</h2>

              <p className="mt-2 text-sm text-neutral-500">
                {card.description}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Hero */}
      <div className="mt-16 rounded-3xl border border-neutral-200 bg-white p-10">
        <div className="flex flex-col items-center justify-center text-center">
          <Image
            src="/HuellaEternaLogo.png"
            alt="Huella Eterna"
            width={240}
            height={240}
            priority
          />

          <h2 className="mt-6 text-2xl font-bold text-neutral-900">
            Huella Eterna
          </h2>

          <p className="mt-3 max-w-xl text-neutral-500">
            Gracias por confiar en nosotros. Desde este panel podrás gestionar
            todas tus solicitudes de una forma rápida y sencilla.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Page;
