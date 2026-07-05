import React from "react";
import {
  Users,
  HeartHandshake,
  ClipboardList,
  Sparkles,
  ShieldCheck,
  LogOut,
} from "lucide-react";

// Definimos el tipo para las secciones disponibles
export type AdminSection = "clientes" | "mascotas" | "ordenes" | "servicios";

interface SidebarProps {
  currentSection: AdminSection;
  setCurrentSection: (section: AdminSection) => void;
}

const Sidebar = ({ currentSection, setCurrentSection }: SidebarProps) => {
  // Configuración de los botones de navegación
  const navItems = [
    { id: "clientes", label: "Clientes", icon: Users },
    { id: "mascotas", label: "Mascotas", icon: HeartHandshake },
    { id: "ordenes", label: "Órdenes / Contratos", icon: ClipboardList },
    { id: "servicios", label: "Servicios", icon: Sparkles },
  ] as const;

  return (
    <aside className="w-64 h-screen bg-slate-900 text-slate-300 flex flex-col justify-between border-r border-slate-800 shrink-0 sticky top-0">
      {/* Top: Logo / Identidad */}
      <div>
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="p-2 bg-emerald-500 rounded-lg text-slate-900">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-white text-base tracking-wide leading-tight">
              Huella Eterna
            </h2>
            <span className="text-xs text-emerald-400 font-medium tracking-wider uppercase">
              Panel Admin
            </span>
          </div>
        </div>

        {/* Menú de Navegación */}
        <nav className="p-4 space-y-1.5 mt-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setCurrentSection(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-emerald-600 text-white shadow-md shadow-emerald-900/20"
                    : "hover:bg-slate-800/60 hover:text-slate-100"
                }`}
              >
                <Icon
                  className={`w-5 h-5 shrink-0 ${isActive ? "text-white" : "text-slate-400"}`}
                />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom: Perfil de Admin / Cerrar Sesión */}
      <div className="p-4 border-t border-slate-800 space-y-3">
        <div className="flex items-center gap-3 px-2 py-1">
          <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center text-sm font-semibold text-white uppercase">
            AD
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium text-white truncate">
              Administrador
            </p>
            <p className="text-xs text-slate-500 truncate">
              admin@huellaeterna.com
            </p>
          </div>
        </div>

        <button
          onClick={() => console.log("Cerrar sesión...")}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Cerrar Sesión
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
