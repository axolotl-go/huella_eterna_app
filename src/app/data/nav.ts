export const Links = {
  public: [
    { href: "/", label: "Inicio" },
    { href: "/login", label: "Iniciar sesión" },
    { href: "/signup", label: "Crear Cuenta" },
  ],
  private: [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/misOrdenes", label: "Mis Órdenes" },
    // { href: "/servicios", label: "Servicios" },
    { href: "/profile", label: "Perfil" },
  ],
  auth: [
    { href: "/admin", label: "Dashboard" },
    { href: "/admin/usuarios", label: "Clientes" },
    // { href: "/admin/mascotas", label: "Mascotas" },
    { href: "/admin/ordenes", label: "Órdenes" },
    { href: "/admin/servicios", label: "Servicios" },
    { href: "/profile", label: "Perfil" },
  ],
};
