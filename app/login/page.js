"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get("email").trim();
    const password = formData.get("password");

    setLoading(true);
    const { error } = await authClient.signIn.email({ email, password });
    setLoading(false);

    if (error) {
      return toast.error(error.message || "Login failed. Check your email and password.");
    }

    toast.success("Login successful! Welcome back.");
    router.push("/");
  };

  const handleGithubLogin = async () => {
    const { error } = await authClient.signIn.social({
      provider: "github",
      callbackURL: "/",
    });
    if (error) {
      toast.error(error.message || "GitHub login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4 py-10">
      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <form onSubmit={handleLogin} className="card-body">
          <h1 className="text-3xl font-bold text-center">Welcome back</h1>
          <p className="text-center text-sm opacity-70">
            Log in to join and manage community events.
          </p>

          <label className="label">Email</label>
          <input name="email" type="email" required className="input input-bordered w-full" placeholder="you@example.com" />

          <label className="label">Password</label>
          <input name="password" type="password" required className="input input-bordered w-full" placeholder="Your password" />

          <button type="submit" disabled={loading} className="btn btn-primary mt-4">
            {loading ? "Logging in..." : "Login"}
          </button>

          <div className="divider">or</div>

          <button type="button" onClick={handleGithubLogin} className="btn btn-outline">
            Continue with GitHub
          </button>

          <p className="text-center text-sm mt-2">
            New here?{" "}
            <Link href="/register" className="link link-primary">Create an account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}