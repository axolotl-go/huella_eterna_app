"use client";

import { useEffect, useState } from "react";
import { FormData } from "../page";

type Service = {
  id: number;
  name: string;
  price: number;
  description: string;
};

interface Props {
  form: FormData;
  setForm: React.Dispatch<React.SetStateAction<FormData>>;
}

const Three = ({ form, setForm }: Props) => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getServices = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/service_type");
        const data = (await res.json()) as Service[];

        setServices(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error al obtener los servicios:", error);
        setServices([]);
      } finally {
        setLoading(false);
      }
    };

    getServices();
  }, []);

  const selected = services.find(
    (service) => service.id === form.service.serviceId,
  );

  if (loading) {
    return (
      <div className="p-8 bg-gradient-to-b from-green-50 to-emerald-50 rounded-lg shadow-lg border border-green-200">
        <p className="text-green-900">Cargando servicios...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-8 bg-gradient-to-b from-green-50 to-emerald-50 rounded-lg shadow-lg border border-green-200">
      <h2 className="text-xl font-bold text-green-900">
        Selecciona un servicio
      </h2>

      <div className="space-y-4">
        {services.map((service) => (
          <button
            key={service.id}
            type="button"
            onClick={() =>
              setForm((prev) => ({
                ...prev,
                service: {
                  serviceId: service.id,
                  name: service.name,
                  price: service.price,
                  description: service.description,
                },
              }))
            }
            className={`w-full text-left p-5 rounded-lg border transition ${
              form.service.serviceId === service.id
                ? "border-green-600 bg-green-100"
                : "border-green-300 bg-white hover:border-green-500 hover:bg-green-50"
            }`}
          >
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-green-900">
                {service.name}
              </h3>

              <span className="font-bold text-green-700">${service.price}</span>
            </div>

            <p className="mt-2 text-green-800">{service.description}</p>
          </button>
        ))}
      </div>

      {selected && (
        <div className="p-5 rounded-lg border border-green-300 bg-white">
          <h3 className="font-bold text-green-900">Servicio seleccionado</h3>

          <div className="mt-3 space-y-2 text-green-800">
            <p>
              <strong>Nombre:</strong> {selected.name}
            </p>

            <p>
              <strong>Descripción:</strong> {selected.description}
            </p>

            <p>
              <strong>Costo:</strong> ${selected.price}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Three;
