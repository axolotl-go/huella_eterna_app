"use client";

import { Logout as logout } from "@/api/user.login";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await logout();
      router.refresh();
    } catch (err) {
      console.error("Falló el cierre de sesión:", err);
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-emerald-600/10 transition-all hover:bg-emerald-700 active:scale-95"
    >
      <span>Cerrar sesión</span>
    </button>
  );
}
