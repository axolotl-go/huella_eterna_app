import {
  User,
  Heart,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Scale,
  Palette,
  Utensils,
  MessageSquare,
  DollarSign,
  Bone,
} from "lucide-react";
import React, { Dispatch, SetStateAction } from "react";
import { FormData } from "../page";

interface Props {
  form: FormData;
  setForm: Dispatch<SetStateAction<FormData>>;
}

const Four = ({ form }: Props) => {
  return (
    <div className="max-w-3xl mx-auto space-y-8 p-8 bg-white rounded-2xl shadow-sm border border-slate-100">
      {/* Encabezado Principal */}
      <div className="border-b border-slate-100 pb-5">
        <h1 className="text-2xl font-bold text-slate-800">
          Resumen del Registro
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Por favor, verifica que todos los datos sean correctos.
        </p>
      </div>

      <div className="space-y-6">
        {/* SECCIÓN: USUARIO */}
        <div className="bg-slate-50/50 rounded-xl p-6 border border-slate-100">
          <div className="flex items-center gap-2 mb-4 text-emerald-600 border-b border-slate-100 pb-2">
            <User className="w-5 h-5" />
            <h2 className="font-semibold text-lg text-slate-800">
              Datos del Usuario
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-600">
            <div>
              <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                Nombre Completo
              </span>
              <p className="mt-1 font-medium text-slate-800">
                {form.owner.fullName || "—"}
              </p>
            </div>
            <div className="flex items-start gap-2">
              <Phone className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" />
              <div>
                <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Teléfono
                </span>
                <p className="mt-1 font-medium text-slate-800">
                  {form.owner.phone || "—"}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Mail className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" />
              <div>
                <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Email
                </span>
                <p className="mt-1 font-medium text-slate-800 break-all">
                  {form.owner.email || "—"}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2 md:col-span-2">
              <MapPin className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" />
              <div>
                <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Dirección
                </span>
                <p className="mt-1 font-medium text-slate-800">
                  {form.owner.address || "—"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SECCIÓN: MASCOTA */}
        <div className="bg-slate-50/50 rounded-xl p-6 border border-slate-100">
          <div className="flex items-center gap-2 mb-4 text-rose-500 border-b border-slate-100 pb-2">
            <Heart className="w-5 h-5 fill-rose-50" />
            <h2 className="font-semibold text-lg text-slate-800">
              Datos de la Mascota
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-5 gap-x-4 text-sm text-slate-600">
            <div>
              <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                Nombre
              </span>
              <p className="mt-1 font-medium text-slate-800">
                {form.pet.name || "—"}
              </p>
            </div>
            <div>
              <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                Especie / Raza
              </span>
              <p className="mt-1 font-medium text-slate-800">
                {form.pet.species}{" "}
                {form.pet.breed ? `(${form.pet.breed})` : "—"}
              </p>
            </div>
            <div>
              <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                Sexo
              </span>
              <p className="mt-1 font-medium text-slate-800">
                {form.pet.sex || "—"}
              </p>
            </div>
            <div className="flex items-start gap-2">
              <Calendar className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" />
              <div>
                <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Edad
                </span>
                <p className="mt-1 font-medium text-slate-800">
                  {form.pet.age || "—"}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Scale className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" />
              <div>
                <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Peso
                </span>
                <p className="mt-1 font-medium text-slate-800">
                  {form.pet.weight || "—"}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Palette className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" />
              <div>
                <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Color
                </span>
                <p className="mt-1 font-medium text-slate-800">
                  {form.pet.color || "—"}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2 md:col-span-3">
              <Bone className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" />
              <div>
                <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Fecha de Fallecimiento
                </span>
                <p className="mt-1 font-medium text-slate-800">
                  {form.pet.diet || "—"}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2 md:col-span-3 bg-white p-3 rounded-lg border border-slate-100">
              <MessageSquare className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" />
              <div>
                <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Observaciones
                </span>
                <p className="mt-1 text-slate-700 italic">
                  {form.pet.observation || "Sin observaciones particulares."}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SECCIÓN: SERVICIO */}
        <div className="bg-emerald-50/40 rounded-3xl p-6 border border-emerald-100 shadow-sm">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-500 rounded-2xl text-white">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 text-lg">
                  Servicio Seleccionado
                </h3>
                <p className="text-sm text-slate-500">
                  Código de autorización único
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-emerald-100 bg-white p-4">
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Servicio
              </p>
              <p className="mt-2 font-semibold text-slate-800">
                {form.service.name || "—"}
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-white p-4">
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Descripción
              </p>
              <p className="mt-2 text-slate-800">
                {form.service.description || "—"}
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-white p-4">
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Precio
              </p>
              <p className="mt-2 font-semibold text-slate-800">
                {form.service.price ? `$${form.service.price}` : "—"}
              </p>
            </div>
          </div>
        </div>

        {/* Cotizacion */}
        <div className="bg-slate-50/50 rounded-3xl p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 mb-4 text-emerald-600 border-b border-slate-100 pb-2">
            <DollarSign className="w-5 h-5" />
            <h2 className="font-semibold text-lg text-slate-800">Cotización</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3 text-sm text-slate-600">
            <div className="rounded-2xl bg-white p-4 border border-slate-100">
              <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                Subtotal
              </span>
              <p className="mt-1 font-medium text-slate-800">
                {form.service.price ? `$${form.service.price}` : "—"}
              </p>
            </div>
            <div className="rounded-2xl bg-white p-4 border border-slate-100">
              <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                Impuestos
              </span>
              <p className="mt-1 font-medium text-slate-800">
                {form.service.price
                  ? `$${(Number(form.service.price) * 0.17).toFixed(2)}`
                  : "—"}
              </p>
            </div>
            <div className="rounded-2xl bg-white p-4 border border-slate-100">
              <span className="block text-xs font-medium text-slate-400 uppercase tracking-wider">
                Total
              </span>
              <p className="mt-1 font-semibold text-slate-900">
                {form.service.price
                  ? `$${(Number(form.service.price) * form.pet.weight + Number(form.service.price) * 0.17).toFixed(2)}`
                  : "—"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Four;
