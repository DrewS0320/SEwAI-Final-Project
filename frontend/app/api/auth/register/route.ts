import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import pool from "../../../../lib/db";

export const runtime = "nodejs";

export async function POST(request: Request) {
    try {
        const { username, email, password } = await request.json();

        if (
            typeof username !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !username.trim() ||
            !email.trim()
        ) {
            return NextResponse.json(
                { error: "All fields are required" },
                { status: 400 }
            );
        }

        const cleanUsername = username.trim();
        const cleanEmail = email.trim().toLowerCase();

        if (
            cleanUsername.length > 50 ||
            cleanEmail.length > 255 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
        ) {
            return NextResponse.json(
                { error: "Invalid username or email" },
                { status: 400 }
            );
        }

        if (
            password.length < 8 ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            return NextResponse.json(
                { error: "Password must be at least 8 characters and at most 72 bytes" },
                { status: 400 }
            );
        }

        const passwordHash = await bcrypt.hash(password, 12);

        const result = await pool.query(
            `INSERT INTO users (username, email, password_hash)
             VALUES ($1, $2, $3)
             ON CONFLICT (email) DO NOTHING
             RETURNING id, username, email`,
            [cleanUsername, cleanEmail, passwordHash]
        );

        if (result.rows.length === 0) {
            return NextResponse.json(
                { error: "Email is already registered" },
                { status: 409 }
            );
        }

        return NextResponse.json(
            {
                message: "Account created successfully",
                user: result.rows[0]
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("Registration error:", error);

        return NextResponse.json(
            { error: "Registration failed" },
            { status: 500 }
        );
    }
}
