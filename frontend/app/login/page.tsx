"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleLogin(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Invalid email or password.");
                return;
            }

            router.push("/");
            router.refresh();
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
                        Welcome back
                            </h1>

                            < p className = "standalone-subtitle" >
                                Log in to track your racing performance.
                </p>

                                    < form onSubmit = { handleLogin } className = "space-y-5" >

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

    < div >
    <label htmlFor="password" className = "mb-2 block" >
        Password
        </label>

        < input
id = "password"
type = "password"
value = { password }
onChange = {(e) => setPassword(e.target.value)}
placeholder = "Enter your password"
autoComplete = "current-password"
className = "w-full rounded-lg border border-[#35435f] bg-[#0b1427] p-3 outline-none focus:border-[#65e6ef]"
required
    />
    </div>

    < div className = "text-right" >
        <Link
                            href="/forgot-password"
className = "text-sm text-[#65e6ef]"
    >
    Forgot password ?
        </Link>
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
{ loading? "Logging in...": "Log in" }
    </Button>

    </form>

    < p className = "mt-6 text-center text-[#a0afc3]" >
        Don't have an account?{" "}
            < Link href = "/register" className = "text-[#65e6ef]" >
                Register
                </Link>
                </p>

                </div>
                </main>
    );
}