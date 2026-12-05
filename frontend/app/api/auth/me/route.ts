import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
import pool from "../../../../lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
    const token = request.cookies.get("kartscope_session")?.value;

    if (!token) {
        return NextResponse.json(
            { error: "Not authenticated" },
            { status: 401 }
        );
    }

    const secret = process.env.AUTH_SECRET;

    if (!secret) {
        return NextResponse.json(
            { error: "Server configuration error" },
            { status: 500 }
        );
    }

    let userId;

    try {
        const { payload } = await jwtVerify(
            token,
            new TextEncoder().encode(secret),
            { algorithms: ["HS256"] }
        );

        userId = payload.userId;

        if (typeof userId !== "number" || !Number.isInteger(userId)) {
            throw new Error("Invalid user ID");
        }
    } catch {
        return NextResponse.json(
            { error: "Invalid or expired session" },
            { status: 401 }
        );
    }

    try {
        const result = await pool.query(
            "SELECT id, username, email FROM users WHERE id = $1",
            [userId]
        );

        if (result.rows.length === 0) {
            return NextResponse.json(
                { error: "User not found" },
                { status: 401 }
            );
        }

        return NextResponse.json({ user: result.rows[0] });
    } catch (error) {
        console.error("Session verification error:", error);

        return NextResponse.json(
            { error: "Session verification failed" },
            { status: 500 }
        );
    }
}
