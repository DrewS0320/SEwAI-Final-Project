"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
    const router = useRouter();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleRegister(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ username, email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.error || data.message || "Registration failed.");
                return;
            }

            router.push("/login");
        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    const inputStyle =
        "w-full rounded-lg border border-[#35435f] bg-[#0b1427] p-3 outline-none focus:border-[#65e6ef]";

    return (
        <main className= "app-shell flex min-h-screen items-center justify-center p-6" >
        <div className="panel w-full max-w-md !p-8" >

            <div className="brand mb-8" >
                KART < span className = "brand-accent" > SCOPE </span>
                    </div>

                    < h1 className = "standalone-title" > Create an account </h1>

                        < p className = "standalone-subtitle" >
                            Start tracking your racing performance.
        </p>

                                < form onSubmit = { handleRegister } className = "space-y-5" >

                                    <div>
                                    <label htmlFor="username" className = "mb-2 block" >
                                        Username
                                        </label>
                                        < input
    id = "username"
    type = "text"
    value = { username }
    onChange = {(e) => setUsername(e.target.value)
}
placeholder = "Enter your username"
autoComplete = "username"
maxLength = { 50}
className = { inputStyle }
required
    />
    </div>

    < div >
    <label htmlFor="email" className = "mb-2 block" >
        Email
        </label>
        < input
id = "email"
type = "email"
value = { email }
onChange = {(e) => setEmail(e.target.value)}
placeholder = "Enter your email"
autoComplete = "email"
className = { inputStyle }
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
placeholder = "Create a password"
autoComplete = "new-password"
minLength = { 8}
className = { inputStyle }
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
placeholder = "Confirm your password"
autoComplete = "new-password"
className = { inputStyle }
required
    />
    </div>

{
    error && (
        <p role="alert" className = "error-text" > { error } </p>
          )
}

<Button
            type="submit"
disabled = { loading }
className = "primary-button full-button !h-11 !text-sm"
    >
{ loading? "Creating account...": "Create account" }
    </Button>

    </form>

    < p className = "mt-6 text-center text-[#a0afc3]" >
        Already have an account ? { " "}
            < Link href = "/login" className = "text-[#65e6ef]" >
                Log in
                </Link>
                </p>

                </div>
                </main>
  );
}
