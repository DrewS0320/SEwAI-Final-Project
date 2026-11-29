import { NextResponse } from "next/server";
import { createHash } from "crypto";
import bcrypt from "bcryptjs";
import pool from "@/lib/db";

export async function POST(request: Request) {
    try {
        const { token, password } = await request.json();

        if (
            typeof token !== "string" ||
            !/^[a-f0-9]{64}$/.test(token) ||
            typeof password !== "string" ||
            password.length < 8 ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            return NextResponse.json(
                { message: "Invalid token or password." },
                { status: 400 }
            );
        }

        const tokenHash = createHash("sha256")
            .update(token)
            .digest("hex");

        const passwordHash = await bcrypt.hash(password, 12);

        const client = await pool.connect();

        try {
            await client.query("BEGIN");

            const result = await client.query(
                `SELECT users.id AS user_id
                 FROM users
                 JOIN password_reset_tokens
                 ON users.id = password_reset_tokens.user_id
                 WHERE token_hash = $1
                 AND expires_at > NOW()
                 AND used_at IS NULL
                 FOR UPDATE OF users`,
                [tokenHash]
            );

            if (result.rows.length === 0) {
                await client.query("ROLLBACK");

                return NextResponse.json(
                    { message: "Invalid or expired reset link." },
                    { status: 400 }
                );
            }

            const userId = result.rows[0].user_id;

            const consumed = await client.query(
                `UPDATE password_reset_tokens
                 SET used_at = NOW()
                 WHERE token_hash = $1
                 AND used_at IS NULL
                 AND expires_at > NOW()
                 RETURNING id`,
                [tokenHash]
            );

            if (consumed.rows.length === 0) {
                await client.query("ROLLBACK");

                return NextResponse.json(
                    { message: "Invalid or expired reset link." },
                    { status: 400 }
                );
            }

            await client.query(
                `UPDATE users
                 SET password_hash = $1
                 WHERE id = $2`,
                [passwordHash, userId]
            );

            await client.query(
                `UPDATE password_reset_tokens
                 SET used_at = NOW()
                 WHERE user_id = $1
                 AND used_at IS NULL`,
                [userId]
            );

            await client.query("COMMIT");

            return NextResponse.json({
                message: "Password reset successfully."
            });

        } catch (error) {
            await client.query("ROLLBACK");
            throw error;
        } finally {
            client.release();
        }

    } catch (error) {
        console.error("Reset password error:", error);

        return NextResponse.json(
            { message: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }
}