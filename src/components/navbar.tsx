import Auth from "@/lib/auth";
import { PawPrint } from "lucide-react";
import Link from "next/link";

const Navbar = async () => {
  const { isAuthenticated, role } = await Auth();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full mx-auto px-6 py-6 flex justify-between items-center bg-stone-50/80 backdrop-blur-md">
      <Link
        href="/"
        className="flex items-center gap-2 font-semibold text-emerald-800 tracking-wide text-lg"
      >
        <PawPrint />
        <span>Funeraria Huella Eterna</span>
      </Link>

      {isAuthenticated ? (
        <nav className="flex gap-6 text-sm font-medium items-center">
          {role === "admin" && (
            <Link
              href="/admin"
              className="text-stone-600 hover:text-emerald-700 transition-colors"
            >
              Panel Admin
            </Link>
          )}

          <Link
            href="/dashboard"
            className="bg-emerald-700 text-stone-50 px-4 py-2 rounded-md hover:bg-emerald-800 transition-colors shadow-sm"
          >
            Ir al Dashboard
          </Link>

          <Link
            href="/dashboard"
            className="bg-emerald-700 text-stone-50 px-4 py-2 rounded-md hover:bg-emerald-800 transition-colors shadow-sm"
          >
            Ir al Dashboard
          </Link>
        </nav>
      ) : (
        <nav className="flex gap-6 text-sm font-medium">
          <Link
            href="/login"
            className="hover:text-emerald-700 transition-colors pt-2"
          >
            Iniciar Sesión
          </Link>
          <Link
            href="/signup"
            className="bg-emerald-700 text-stone-50 px-4 py-2 rounded-md hover:bg-emerald-800 transition-colors shadow-sm"
          >
            Registrarse
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
