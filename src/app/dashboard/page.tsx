import { PlusCircle } from "lucide-react";
import Link from "next/link";

const Page = () => {
  return (
    <>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-primary uppercase tracking-widest mb-1">
            Panel de usuario
          </p>
          <h1 className="text-2xl font-bold text-neutral-900 tracking-tight">
            Bienvenido, Admon
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Aquí puedes gestionar todas tus solicitudes de cremación.
          </p>
        </div>

        <Link
          href="/order"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 active:scale-95 transition-all self-start"
        >
          <PlusCircle className="w-4 h-4" />
          Nueva Solicitud
        </Link>
      </div>
    </>
  );
};

export default Page;
