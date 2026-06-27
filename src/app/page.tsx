import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50 flex flex-col justify-between text-stone-700 font-sans">
      {/* Hero Central */}
      <main className="max-w-3xl mx-auto px-6 text-center py-20 my-auto flex flex-col items-center">
        <span className="text-xs font-semibold tracking-widest text-emerald-700 uppercase bg-emerald-50 px-3 py-1 rounded-full mb-6">
          Un adiós con amor y dignidad
        </span>
        <h1 className="text-4xl sm:text-5xl font-serif text-stone-800 mb-6 leading-tight">
          Honrando la memoria de tu compañero más fiel
        </h1>
        <p className="text-base sm:text-lg text-stone-500 max-w-xl mb-10 leading-relaxed">
          Te acompañamos en el proceso de despedida de tu mascota, brindando un
          servicio cálido, respetuoso y profesional en sus últimos momentos.
        </p>

        {/* CTAs Principales */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link
            href="/signup"
            className="bg-emerald-700 text-stone-50 px-8 py-3 rounded-md font-medium hover:bg-emerald-800 transition-all shadow-md text-center"
          >
            Crear una Cuenta
          </Link>
          <Link
            href="/login"
            className="border border-stone-300 text-stone-600 px-8 py-3 rounded-md font-medium hover:bg-stone-100 transition-all text-center"
          >
            Acceder al Portal
          </Link>
        </div>
      </main>

      {/* Footer Discreto */}
      <footer className="max-w-5xl w-full mx-auto px-6 py-6 text-center text-xs text-stone-400 border-t border-stone-200/60">
        <p>
          &copy; {new Date().getFullYear()} Eternal Paw. Todos los derechos
          reservados.
        </p>
      </footer>
    </div>
  );
}
