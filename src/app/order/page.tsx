"use client";
import React, { useEffect, useState } from "react";
import { ArrowLeft, Building, Dog, Info, PiggyBank, User } from "lucide-react";

import One from "./steps/one";
import Two from "./steps/two";
import Three from "./steps/three";
import Link from "next/link";
import Four from "./steps/four";
import Auth from "@/lib/auth";
import { CreateOrder } from "@/api/orden.route";
import { useRouter } from "next/navigation";

const steps = [
  { number: 1, title: "Datos del dueño", step: One, icon: User },
  { number: 2, title: "Mascota", step: Two, icon: Dog },
  { number: 3, title: "Servicio", step: Three, icon: Building },
  { number: 4, title: "Confirmacion", step: Four, icon: PiggyBank },
];

export interface FormData {
  owner: {
    name: string;
    phone: string;
    email: string;
    address: string;
  };
  pet: {
    name: string;
    species: string;
    breed: string;
    sex: string;
    age: number | null;
    weight: number;
    color: string;
    death_date: string;
    observation: string;
  };
  service: {
    serviceId: number | null;
    PickupRequired: boolean;
    name: string;
    price: number | null;
    description: string;
  };
}

const initialForm: FormData = {
  owner: { name: "", phone: "", email: "", address: "" },
  pet: {
    name: "",
    species: "",
    breed: "",
    sex: "",
    age: null,
    weight: 0,
    color: "",
    death_date: "",
    observation: "",
  },
  service: {
    serviceId: null,
    PickupRequired: true,
    name: "",
    price: null,
    description: "",
  },
};

const Page = () => {
  const router = useRouter();
  const [form, setForm] = useState<FormData>(initialForm);
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      await Auth();
    }
    checkAuth();
  }, []);

  const nextStep = () => {
    if (step === 1) {
      if (
        form.owner.name.trim() === "" ||
        form.owner.phone.trim() === "" ||
        form.owner.email.trim() === "" ||
        form.owner.address.trim() === ""
      ) {
        setError("Porfavor Rellena toda la informacion.");
        return;
      }
    }

    if (step === 2) {
      if (
        form.pet.name.trim() === "" ||
        form.pet.species.trim() === "" ||
        form.pet.breed.trim() === "" ||
        form.pet.weight === null ||
        form.pet.sex.trim() === "" ||
        form.pet.age === null ||
        form.pet.age < 0 ||
        form.pet.color.trim() === "" ||
        form.pet.death_date.trim() === "" ||
        form.pet.observation.trim() === ""
      ) {
        setError("Porfavor Rellena toda la informacion.");
        return;
      }
    }

    if (step === 3) {
      if (form.service.serviceId === null) {
        setError("Porfavor Rellena toda la informacion.");
        return;
      }
    }

    setError("");
    if (step < steps.length) {
      setStep((s) => s + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setError("");
      setStep((s) => s - 1);
    }
  };

  const CurrentStep = steps[step - 1].step;

  const SubmitOrder = async () => {
    if (loading) return;

    try {
      setLoading(true);
      setError("");

      await CreateOrder({
        Pet: {
          ...form.pet,
          death_date: new Date(form.pet.death_date).toISOString(),
        },
        service_type_id: form.service.serviceId!,
        pickup_required: form.service.PickupRequired,
      });

      // Redirección inmediata tras el éxito del API
      router.push("/misOrdenes");
    } catch (err) {
      console.error(err);
      setError("Hubo un error al procesar tu orden. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Link
        href="/"
        className="inline-flex hover:text-emerald-700 items-center gap-2 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver
      </Link>
      <div className="max-w-3xl mx-auto bg-white/80 backdrop-blur rounded-xl shadow-md p-6">
        <h1 className="text-2xl font-semibold text-emerald-700">
          Huella Eterna — Nuevo pedido
        </h1>
        <p className="text-sm text-emerald-500 mt-1">
          Formulario para reservar servicio
        </p>

        <div className="mt-6 flex items-center gap-4">
          {steps.map((s) => (
            <div
              key={s.number}
              className={`flex-1 text-center py-2 rounded ${
                s.number === step
                  ? "bg-emerald-100 text-emerald-700 font-medium"
                  : "text-emerald-400"
              }`}
            >
              <s.icon className="mx-auto" />
              <div className="text-sm">{s.title}</div>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <CurrentStep form={form} setForm={setForm} />

          {error && (
            <div className="w-full bg-red-50 border border-red-200 rounded-lg p-4 mt-4 flex items-start gap-3">
              <Info className="text-red-800" />
              <div>
                <div className="text-sm font-medium text-red-800">Error</div>
                <div className="text-sm text-red-700">{error}</div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 flex justify-between">
          <button
            onClick={prevStep}
            className="px-4 py-2 rounded bg-emerald-50 text-emerald-700 hover:bg-emerald-100 disabled:opacity-50"
            disabled={step === 1 || loading}
          >
            Atrás
          </button>

          <div className="flex gap-2">
            {step < steps.length ? (
              <button
                onClick={nextStep}
                className="px-4 py-2 rounded bg-emerald-600 text-white hover:bg-emerald-700"
              >
                Siguiente
              </button>
            ) : (
              <button
                onClick={SubmitOrder}
                disabled={loading}
                className="px-4 py-2 rounded bg-emerald-700 text-white hover:bg-emerald-800 disabled:bg-emerald-400"
              >
                {loading ? "Procesando..." : "Confirmar y Enviar"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
