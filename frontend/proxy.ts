import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export default async function proxy(request: NextRequest) {
    const token = request.cookies.get("kartscope_session")?.value;
    const secret = process.env.AUTH_SECRET;

    if (token && secret) {
        try {
            const { payload } = await jwtVerify(
                token,
                new TextEncoder().encode(secret),
                { algorithms: ["HS256"] }
            );

            if (
                typeof payload.userId === "number" &&
                Number.isInteger(payload.userId)
            ) {
                return NextResponse.next();
            }
        } catch {
            // Invalid or expired session
        }
    }

    return NextResponse.redirect(
        new URL("/register", request.url)
    );
}

export const config = {
    matcher: [
        "/dashboard/:path*",
        "/analysis/:path*",
        "/upload/:path*",
        "/scoring/:path*",
        "/progression/:path*"
    ]
};