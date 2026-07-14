"use client";

import { Dispatch, SetStateAction, useEffect } from "react";
import { FormData } from "../page";
import Auth from "@/lib/auth";
import Link from "next/link";

interface Props {
  form: FormData;
  setForm: Dispatch<SetStateAction<FormData>>;
}

const One = ({ form, setForm }: Props) => {
  useEffect(() => {
    async function loadUser() {
      const user = await Auth();

      if (!user) return;

      setForm((prev) => ({
        ...prev,
        owner: {
          name: user.name ?? "",
          phone: user.phone ?? "",
          email: user.email ?? "",
          address: user.address ?? "",
        },
      }));
    }

    loadUser();
  }, [setForm]);

  const handleChange =
    (field: keyof FormData["owner"]) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({
        ...prev,
        owner: {
          ...prev.owner,
          [field]: e.target.value,
        },
      }));
    };

  return (
    <form className="space-y-6 rounded-lg border border-green-200 bg-gradient-to-b from-green-50 to-emerald-50 p-8 shadow-lg">
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-green-900">
          Dueño del Legado
        </label>
        <input
          type="text"
          disabled
          value={form.owner.name}
          onChange={handleChange("name")}
          placeholder="Nombre completo"
          className="w-full rounded-md border border-green-300 bg-white px-4 py-2 text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-semibold text-green-900">
          Teléfono
        </label>
        <input
          type="tel"
          disabled
          value={form.owner.phone}
          onChange={handleChange("phone")}
          maxLength={15}
          placeholder="+52 (871) 000-0000"
          className="w-full rounded-md border border-green-300 bg-white px-4 py-2 text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-semibold text-green-900">
          Email
        </label>
        <input
          type="email"
          disabled
          value={form.owner.email}
          onChange={handleChange("email")}
          placeholder="tu@email.com"
          className="w-full rounded-md border border-green-300 bg-white px-4 py-2 text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div className="space-y-2">
        <label className="inline text-sm font-semibold text-green-900">
          Dirección
          <Link href="/profile" className="inline text-emerald-500 ml-2">
            (Editar Dirección)
          </Link>
        </label>

        <input
          type="text"
          disabled
          value={form.owner.address}
          onChange={handleChange("address")}
          placeholder="Calle, número, ciudad"
          className="w-full rounded-md border border-green-300 bg-white px-4 py-2 text-green-900 focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        <label className="flex items-center gap-3 rounded-md border border-green-200 bg-green-50 p-3 cursor-pointer">
          <input
            type="checkbox"
            checked={form.service.PickupRequired}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                pickup: e.target.checked,
              }))
            }
            className="h-4 w-4 accent-green-600"
          />

          <div>
            <p className="text-sm font-medium text-green-900">
              Recoger a mi mascota en casa
            </p>
            <p className="text-xs text-green-700">
              Servicio con costo adicional.
            </p>
          </div>
        </label>
      </div>
    </form>
  );
};

export default One;
