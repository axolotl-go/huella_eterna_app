import { NextRequest, NextResponse } from "next/server";
import { JWTVerify } from "./api/auth.route";

const PRIVATE_ROUTES = [
  "/dashboard",
  "/solicitar",
  "/admin",
  "/order",
  "/profile",
  "/misOrdenes",
];
const AUTH_ROUTES = ["/login", "/signup"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isPrivate = PRIVATE_ROUTES.some((route) => pathname.startsWith(route));
  const isAuth = AUTH_ROUTES.some((route) => pathname.startsWith(route));

  const token = req.cookies.get("token")?.value;

  if (!token) {
    if (isPrivate) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
    return NextResponse.next();
  }

  try {
    const data = await JWTVerify(token);

    if (pathname.startsWith("/admin") && data.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    if (data?.authenticated === true) {
      if (isAuth) {
        return NextResponse.redirect(new URL("/admin", req.url));
      }

      return NextResponse.next();
    }

    if (isPrivate) {
      return NextResponse.redirect(new URL("/login", req.url));
    }

    return NextResponse.next();
  } catch (error) {
    console.log("Middleware: Token inválido, expirado o error de red.");

    if (isPrivate) {
      const response = NextResponse.redirect(new URL("/login", req.url));
      response.cookies.delete("token");
      return response;
    }

    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/solicitar/:path*",
    "/admin/:path*",
    "/misOrdenes/:path*",
    "/login",
    "/signup",
    "/order/:path*",
    "/profile",
  ],
};
