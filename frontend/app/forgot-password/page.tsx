"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");
        setMessage("");
        setLoading(true);

        try {
            const response = await fetch("/api/auth/forgot-password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email })
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Something went wrong.");
                return;
            }

            setMessage(data.message);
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
                        Forgot password ?
                            </h1>

                            < p className = "standalone-subtitle" >
                                Enter your email to receive a password reset link.
                </p>

                                    < form onSubmit = { handleSubmit } className = "space-y-5" >
                                        <div>
                                        <label htmlFor="email" className = "mb-2 block" >
                                            Email
                                            </label>

                                            < input
    id = "email"
    type = "email"
    value = { email }
    onChange = {(e) => setEmail(e.target.value)
}
placeholder = "Enter your email"
autoComplete = "email"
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

{
    message && (
        <p role="status" className = "text-[#65e6ef] text-sm" >
        { message }
            </p>
                    )
}

<Button
                        type="submit"
disabled = { loading }
className = "primary-button full-button !h-11 !text-sm"
    >
{ loading? "Sending...": "Send reset link" }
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