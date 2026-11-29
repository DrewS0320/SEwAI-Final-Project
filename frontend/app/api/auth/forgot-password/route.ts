import { NextResponse } from "next/server";
import { randomBytes, createHash } from "crypto";
import { Resend } from "resend";
import pool from "@/lib/db";

export async function POST(request: Request) {
    try {
        const { email } = await request.json();

        if (typeof email !== "string" || !email.trim()) {
            return NextResponse.json(
                { message: "Email is required." },
                { status: 400 }
            );
        }

        const successMessage =
            "Please check your inbox for password reset instructions.";

        const result = await pool.query(
            "SELECT id, email FROM users WHERE email = $1",
            [email.trim().toLowerCase()]
        );

        if (result.rows.length === 0) {
            return NextResponse.json({
                message: successMessage
            });
        }

        const user = result.rows[0];

        const token = randomBytes(32).toString("hex");

        const tokenHash = createHash("sha256")
            .update(token)
            .digest("hex");

        await pool.query(
            `INSERT INTO password_reset_tokens
            (user_id, token_hash, expires_at)
            VALUES ($1, $2, NOW() + INTERVAL '15 minutes')`,
            [user.id, tokenHash]
        );

        const resend = new Resend(process.env.RESEND_API_KEY);

        const resetLink =
            `${process.env.APP_URL}/reset-password?token=${token}`;

        const { error } = await resend.emails.send({
            from: process.env.EMAIL_FROM!,
            to: user.email,
            subject: "KartScope Password Reset",
            text: `You requested a password reset for your KartScope account.

Reset your password using this link:
${resetLink}

This link expires in 15 minutes.

If you did not request a password reset, ignore this email.`
        });

        if (error) {
            console.error("Password reset email failed:", error.message);
        }

        return NextResponse.json({
            message: successMessage
        });

    } catch (error) {
        console.error("Forgot password error:", error);

        return NextResponse.json(
            { message: "Something went wrong. Please try again." },
            { status: 500 }
        );
    }
}