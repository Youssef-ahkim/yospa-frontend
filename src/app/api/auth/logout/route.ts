import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

function getBackendApiBaseUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api").replace(/\/+$/, "");
  return raw.endsWith("/api") ? raw : `${raw}/api`;
}

export async function POST(request: NextRequest) {
  const cookieStore = await cookies();
  const cookieToken = cookieStore.get("yospa_session_token")?.value;
  const authHeader = request.headers.get("authorization");
  const bearerHeader =
    cookieToken ? `Bearer ${cookieToken}` : authHeader?.startsWith("Bearer ") ? authHeader : null;

  if (bearerHeader) {
    try {
      await fetch(`${getBackendApiBaseUrl()}/logout`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: bearerHeader,
        },
        cache: "no-store",
      });
    } catch {
      // Ignore upstream network errors so the local session cookie is always cleared
    }
  }

  const response = NextResponse.json({ message: "Logged out successfully" }, { status: 200 });
  response.cookies.set("yospa_session_token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  return response;
}
