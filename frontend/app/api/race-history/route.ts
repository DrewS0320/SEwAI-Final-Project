import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { getAuthenticatedUserId } from "@/lib/auth";

export async function GET() {
    const userId = await getAuthenticatedUserId();

    if (!userId) {
        return NextResponse.json(
            { error: "Unauthorized" },
            { status: 401 }
        );
    }

    try {
        const result = await pool.query(
            `SELECT id, track_name, score,
                    finish_time_ms, created_at
             FROM race_results
             WHERE user_id = $1
             ORDER BY created_at ASC, id ASC`,
            [userId]
        );

        return NextResponse.json({
            races: result.rows
        });
    } catch (error) {
        console.error("Failed to retrieve race history:", error);

        return NextResponse.json(
            { error: "Failed to retrieve race history." },
            { status: 500 }
        );
    }
}