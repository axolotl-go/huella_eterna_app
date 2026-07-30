import Link from "next/link";

interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
}

const services: Service[] = [
  {
    id: 1,
    name: "Composta",
    description:
      "Transformamos los restos de tu mascota en composta mediante un proceso natural y responsable con el medio ambiente.",
    price: 1800,
  },
  {
    id: 2,
    name: "Cremación Individual",
    description:
      "La cremación se realiza de manera individual y las cenizas son entregadas a la familia en una urna.",
    price: 3500,
  },
  {
    id: 3,
    name: "Cremación Comunitaria",
    description:
      "Servicio compartido con otras mascotas, sin recuperación de cenizas.",
    price: 1500,
  },
];

export default async function Page() {
  return (
    <main className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          Servicios
        </p>

        <h1 className="mt-1 text-3xl font-bold text-neutral-900">
          Servicios y precios
        </h1>

        <p className="mt-2 max-w-2xl text-sm text-neutral-500">
          Conoce las opciones que ofrecemos para despedir a tu mascota con
          respeto, tranquilidad y cuidado. Todos los precios son transparentes y
          podrás seleccionar el servicio que mejor se adapte a tus necesidades.
        </p>
      </div>

      {/* Cards */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.id}
            className="rounded-2xl border border-neutral-200 bg-white p-6 transition hover:border-primary hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                  Servicio
                </p>

                <h2 className="mt-2 text-xl font-bold text-neutral-900">
                  {service.name}
                </h2>
              </div>

              <div className="rounded-xl bg-emerald-600 px-4 py-2">
                <span className="text-lg font-bold text-white">
                  ${service.price.toFixed(2)}
                </span>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-neutral-500">
              {service.description}
            </p>

            <div className="mt-6 border-t border-neutral-100 pt-5">
              <Link
                href={`/order?service=${service.id}`}
                className="inline-flex w-full items-center justify-center rounded-xl bg-primary px-4 py-3 font-medium text-white transition hover:bg-primary/90"
              >
                Solicitar servicio
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Información */}
      <div className="mt-12 rounded-2xl border border-neutral-200 bg-white p-8">
        <h2 className="text-xl font-bold text-neutral-900">
          Recolección a domicilio
        </h2>

        <p className="mt-3 text-neutral-500 leading-7">
          Si no puedes trasladar a tu mascota, podemos acudir a tu domicilio. El
          costo del traslado dependerá de la distancia y será informado antes de
          confirmar la solicitud.
        </p>
      </div>
    </main>
  );
}
