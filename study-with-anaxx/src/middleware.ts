import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const envReady =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  const protectedAdmin =
    request.nextUrl.pathname.startsWith("/admin") && !request.nextUrl.pathname.startsWith("/admin/login");
  if (!envReady || !protectedAdmin) return NextResponse.next();

  let response = NextResponse.next();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet) => {
          // write cookies to the outgoing response; Next middleware allows setting response.cookies
          cookiesToSet.forEach(({ name, value, options }) => {
            try {
              // options may include path, httpOnly, sameSite, expires
              // response.cookies.set accepts an object in newer Next versions
              // Fallback to simple set when options not available
              if (response.cookies && typeof response.cookies.set === "function") {
                // @ts-ignore - types vary between Next versions
                response.cookies.set({ name, value, ...options });
              }
            } catch (e) {
              // swallow cookie set errors in middleware to avoid crashing the request
              console.warn("Failed to set cookie in middleware", e);
            }
          });
        },
      },
    },
  );

  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return NextResponse.redirect(new URL("/admin/login", request.url));

    const { data } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();

    if (data?.role !== "admin") return NextResponse.rewrite(new URL("/403", request.url));

    return response;
  } catch (err) {
    // If anything goes wrong, redirect to login as a safe default
    console.error("Middleware auth error:", err);
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
}

export const config = { matcher: ["/admin/:path*"] };