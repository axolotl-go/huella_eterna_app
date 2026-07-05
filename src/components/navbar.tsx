import Auth from "@/lib/auth";
import { Menu, PawPrint, X } from "lucide-react";
import Link from "next/link";
import MobileNav from "./mobile-navbar";

const Links = {
  public: [
    { href: "/", label: "Inicio" },
    { href: "/login", label: "Iniciar sesión" },
    { href: "/signup", label: "Crear Cuenta" },
  ],
  private: [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/ordenes", label: "Órdenes" },
    { href: "/servicios", label: "Servicios" },
  ],
  auth: [
    { href: "/admin", label: "Dashboard" },
    { href: "/admin/clientes", label: "Clientes" },
    { href: "/admin/mascotas", label: "Mascotas" },
    { href: "/admin/ordenes", label: "Órdenes" },
    { href: "/admin/servicios", label: "Servicios" },
  ],
};

const Navbar = async () => {
  const { isAuthenticated, role } = await Auth();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-stone-100 bg-white/75 backdrop-blur-md transition-all duration-300">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex flex-col min-w-0">
            <span className="font-semibold text-sm sm:text-base tracking-tight text-stone-900 leading-none mb-1">
              Funeraria Huella Eterna
            </span>
            <span className="text-xxs sm:text-xs text-stone-500 font-medium tracking-wide block">
              Siempre contigo
            </span>
          </div>
        </Link>

        {/* PC Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {isAuthenticated ? (
            <div className="flex items-center gap-1 border-r border-stone-200 pr-3 mr-2">
              {role !== "admin"
                ? Links.private.map((i) => (
                    <Link
                      key={i.href}
                      href={i.href}
                      className="rounded-lg px-3 py-1.5 text-sm font-medium text-stone-600 transition-all hover:bg-stone-50 hover:text-stone-900"
                    >
                      {i.label}
                    </Link>
                  ))
                : Links.auth.map((i) => (
                    <Link
                      key={i.href}
                      href={i.href}
                      className="rounded-lg px-3 py-1.5 text-sm font-medium text-stone-600 transition-all hover:bg-stone-50 hover:text-stone-900"
                    >
                      {i.label}
                    </Link>
                  ))}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="rounded-xl px-4 py-2 text-sm font-medium text-stone-600 transition-all hover:bg-stone-50 hover:text-stone-900"
              >
                Iniciar sesión
              </Link>
              <Link
                href="/signup"
                className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-emerald-600/10 transition-all hover:bg-emerald-700 active:scale-95"
              >
                Registrarse
              </Link>
            </div>
          )}
        </nav>

        {/* mobile Nav */}
        <MobileNav isAuthenticated={isAuthenticated} role={role} />
      </div>
    </header>
  );
};

export default Navbar;
