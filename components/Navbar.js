"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function Navbar() {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const saved = localStorage.getItem("theme") || "light";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("theme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  const handleLogout = async () => {
    await authClient.signOut();
    toast.success("Logged out successfully");
    router.push("/");
  };

  return (
    <div className="navbar bg-base-100 shadow-sm sticky top-0 z-50 px-4 md:px-8">
      <div className="flex-1">
        <Link href="/" className="text-2xl font-bold text-primary">
          HelpingHands
        </Link>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <Link href="/events" className="btn btn-ghost">
          Upcoming Events
        </Link>

        <button onClick={toggleTheme} className="btn btn-ghost btn-circle" aria-label="Toggle theme">
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        {user ? (
          <div className="flex items-center gap-2">
            <div className="dropdown dropdown-end">
              <div className="tooltip tooltip-bottom" data-tip={user.name}>
                <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                  <div className="w-10 rounded-full">
                    <img src={user.image || "https://i.pravatar.cc/150"} alt={user.name} />
                  </div>
                </div>
              </div>
              <ul tabIndex={0} className="menu dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow">
                <li><Link href="/create-event">Create Event</Link></li>
                <li><Link href="/manage-events">Manage Events</Link></li>
                <li><Link href="/joined-events">Joined Events</Link></li>
              </ul>
            </div>
            <button onClick={handleLogout} className="btn btn-primary btn-sm">
              Logout
            </button>
          </div>
        ) : (
          <Link href="/login" className="btn btn-primary btn-sm">
            Login
          </Link>
        )}
      </div>
    </div>
  );
}
