import { cookies } from "next/headers";
import { jwtVerify } from "jose";

export async function getAuthenticatedUserId(): Promise<number | null> {
    const cookieStore = await cookies();
    const token = cookieStore.get("kartscope_session")?.value;
    const secret = process.env.AUTH_SECRET;

    if (!token || !secret) {
        return null;
    }

    try {
        const { payload } = await jwtVerify(
            token,
            new TextEncoder().encode(secret),
            { algorithms: ["HS256"] }
        );

        if (
            typeof payload.userId === "number" &&
            Number.isInteger(payload.userId) &&
            payload.userId > 0
        ) {
            return payload.userId;
        }

        return null;
    } catch {
        return null;
    }
}