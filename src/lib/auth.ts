"use server";
import { JWTVerify } from "@/api/auth.route";
import { cookies } from "next/headers";

interface AuthResult {
  isAuthenticated: boolean;
  role: string | null;

  name: string;
  email: string;
  phone: string;
  address: string;
}

/**
 * Server-side authentication check.
 * Reads the JWT from the cookie store and validates it against the API.
 * Safe to call from Server Components and the root layout.
 */
const Auth = async (): Promise<AuthResult> => {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) {
    return {
      isAuthenticated: false,
      role: null,
      name: "",
      email: "",
      phone: "",
      address: "",
    };
  }

  try {
    const data = await JWTVerify(token);

    if (data.authenticated !== true) {
      return {
        isAuthenticated: false,
        role: null,
        name: "",
        email: "",
        phone: "",
        address: "",
      };
    }

    return {
      isAuthenticated: true,
      role: data.role,
      name: data.name,
      email: data.email,
      phone: data.phone,
      address: data.address,
    };
  } catch {
    console.log("error");

    return {
      isAuthenticated: false,
      role: null,
      name: "",
      email: "",
      phone: "",
      address: "",
    };
  }
};

export default Auth;
