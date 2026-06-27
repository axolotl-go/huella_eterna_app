"use server";
import { JWTVerify } from "@/api/auth.route";
import { cookies } from "next/headers";

interface AuthResult {
  isAuthenticated: boolean;
  role: string | null;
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
    return { isAuthenticated: false, role: null };
  }

  try {
    const data = await JWTVerify(token);

    if (data.authenticated !== true) {
      return { isAuthenticated: false, role: null };
    }

    return { isAuthenticated: true, role: data.role };
  } catch {
    console.log("error");
    return { isAuthenticated: false, role: "" };
  }
};

export default Auth;
