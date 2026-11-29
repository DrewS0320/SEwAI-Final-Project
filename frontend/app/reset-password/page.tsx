"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function ResetPasswordPage() {
    const router = useRouter();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");

        const token = new URLSearchParams(
            window.location.search
        ).get("token");

        if (!token) {
            setError("Invalid password reset link.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch("/api/auth/reset-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ token, password })
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Password reset failed.");
                return;
            }

            router.replace("/login");
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className= "app-shell flex min-h-screen items-center justify-center p-6" >
        <div className="panel w-full max-w-md !p-8" >

            <div className="brand mb-8" >
                KART < span className = "brand-accent" > SCOPE </span>
                    </div>

                    < h1 className = "standalone-title" >
                        Reset password
                            </h1>

                            < p className = "standalone-subtitle" >
                                Create a new password for your account.
                </p>

                                    < form onSubmit = { handleSubmit } className = "space-y-5" >

                                        <div>
                                        <label htmlFor="password" className = "mb-2 block" >
                                            New password
                                                </label>

                                                < input
    id = "password"
    type = "password"
    value = { password }
    onChange = {(e) => setPassword(e.target.value)
}
placeholder = "Enter new password"
autoComplete = "new-password"
minLength = { 8}
className = "w-full rounded-lg border border-[#35435f] bg-[#0b1427] p-3 outline-none focus:border-[#65e6ef]"
required
    />
    </div>

    < div >
    <label htmlFor="confirmPassword" className = "mb-2 block" >
        Confirm password
            </label>

            < input
id = "confirmPassword"
type = "password"
value = { confirmPassword }
onChange = {(e) => setConfirmPassword(e.target.value)}
placeholder = "Confirm new password"
autoComplete = "new-password"
minLength = { 8}
className = "w-full rounded-lg border border-[#35435f] bg-[#0b1427] p-3 outline-none focus:border-[#65e6ef]"
required
    />
    </div>

{
    error && (
        <p role="alert" className = "error-text" >
        { error }
            </p>
                    )
}

<Button
                        type="submit"
disabled = { loading }
className = "primary-button full-button !h-11 !text-sm"
    >
{ loading? "Resetting...": "Reset password" }
    </Button>

    </form>

    < p className = "mt-6 text-center" >
        <Link href="/login" className = "text-[#65e6ef]" >
            Back to login
                </Link>
                </p>

                </div>
                </main>
    );
}