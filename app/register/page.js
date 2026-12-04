"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const photoURL = formData.get("photoURL").trim();
    const password = formData.get("password");

    if (!/[A-Z]/.test(password)) {
      return toast.error("Password must have an uppercase letter");
    }
    if (!/[a-z]/.test(password)) {
      return toast.error("Password must have a lowercase letter");
    }
    if (password.length < 6) {
      return toast.error("Password must be at least 6 characters long");
    }

    setLoading(true);
    const { error } = await authClient.signUp.email({
      name,
      email,
      password,
      image: photoURL,
    });
    setLoading(false);

    if (error) {
      return toast.error(error.message || "Registration failed");
    }

    toast.success("Registration successful! Welcome aboard.");
    router.push("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4 py-10">
      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <form onSubmit={handleRegister} className="card-body">
          <h1 className="text-3xl font-bold text-center">Create your account</h1>
          <p className="text-center text-sm opacity-70">
            Join your community and make a difference.
          </p>

          <label className="label">Name</label>
          <input name="name" type="text" required className="input input-bordered w-full" placeholder="Your full name" />

          <label className="label">Email</label>
          <input name="email" type="email" required className="input input-bordered w-full" placeholder="you@example.com" />

          <label className="label">Photo URL</label>
          <input name="photoURL" type="url" required className="input input-bordered w-full" placeholder="https://..." />

          <label className="label">Password</label>
          <input name="password" type="password" required className="input input-bordered w-full" placeholder="At least 6 characters" />

          <button type="submit" disabled={loading} className="btn btn-primary mt-4">
            {loading ? "Creating account..." : "Register"}
          </button>

          <p className="text-center text-sm mt-2">
            Already have an account?{" "}
            <Link href="/login" className="link link-primary">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}