"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

type Auth = {
  isAuthenticated: boolean;
  role: string | null;
};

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

const MobileNav = ({ isAuthenticated, role }: Auth) => {
  const [open, setOpen] = useState(false);

  // Función útil para cerrar el menú de golpe
  const closeMenu = () => setOpen(false);

  // Evitar overflow del body cuando el menú móvil está abierto
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden relative">
      {/* Botón Abrir / Cerrar */}
      <button
        onClick={() => setOpen(!open)}
        className="relative z-50 rounded-xl p-2 block text-stone-600 hover:bg-stone-100 hover:text-stone-900 transition-all active:scale-95"
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Fondo Oscuro / Overlay */}
      <div
        onClick={closeMenu}
        className={`fixed inset-0 h-screen w-screen top-16 z-40 bg-stone-950/15 backdrop-blur-sm transition-all duration-300 ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Sidebar */}
      <aside
        className={`fixed top-16 right-0 bottom-0 z-50 w-full max-w-75 bg-white h-screen border-l border-stone-100 p-6 flex flex-col transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Cabecera Interna del Sidebar */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-100">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
            {isAuthenticated ? `Menú (${role})` : "Navegación"}
          </span>
        </div>

        {/* Cuerpo / Enlaces */}
        <div className="mt-6 flex-1 flex flex-col justify-between">
          <nav className="space-y-1.5">
            {isAuthenticated ? (
              role !== "admin" ? (
                Links.private.map((i) => (
                  <Link
                    key={i.href}
                    href={i.href}
                    onClick={closeMenu} // 🟢 Cierra el menú al hacer clic en un enlace
                    className="block rounded-xl px-4 py-3 text-base font-medium text-stone-600 transition-all hover:bg-emerald-50 hover:text-emerald-700"
                  >
                    {i.label}
                  </Link>
                ))
              ) : (
                Links.auth.map((i) => (
                  <Link
                    key={i.href}
                    href={i.href}
                    onClick={closeMenu}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-stone-600 transition-all hover:bg-stone-50 hover:text-stone-900"
                  >
                    {i.label}
                  </Link>
                ))
              )
            ) : (
              <div className="flex flex-col gap-3 pt-2">
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="flex h-11 items-center justify-center rounded-xl border border-stone-200 px-4 text-sm font-semibold text-stone-700 transition-all hover:bg-stone-50 active:scale-[0.98]"
                >
                  Iniciar sesión
                </Link>
                <Link
                  href="/signup"
                  onClick={closeMenu}
                  className="flex h-11 items-center justify-center rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white shadow-md shadow-emerald-600/10 transition-all hover:bg-emerald-700 active:scale-[0.98]"
                >
                  Registrarse
                </Link>
              </div>
            )}
          </nav>

          {/* Detalle inferior */}
          {isAuthenticated && (
            <div className="pt-4 border-t border-stone-100 text-center">
              <p className="text-xs text-stone-400">Sesión activa</p>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

export default MobileNav;
