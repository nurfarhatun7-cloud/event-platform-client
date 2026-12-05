"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { formatDate } from "@/components/EventCard";

export default function JoinedEventsPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [joins, setJoins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isPending) return;

    if (!session) {
      router.push("/login");
      return;
    }

    const loadJoins = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/joins?email=${encodeURIComponent(session.user.email)}`
        );
        setJoins(await res.json());
      } catch (error) {
        setJoins([]);
      }
      setLoading(false);
    };
    loadJoins();
  }, [isPending, session, router]);

  if (isPending || loading) {
    return (
      <div className="flex justify-center py-32">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center">Joined Events</h1>
      <p className="text-center opacity-70 mt-2 mb-8">
        Events you have signed up for, soonest first.
      </p>

      {joins.length === 0 && (
        <p className="text-center py-20 opacity-70">
          You have not joined any event yet.{" "}
          <Link href="/events" className="link link-primary">Browse upcoming events</Link>
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {joins.map((join) => (
          <div key={join._id} className="card bg-base-100 shadow-md h-full">
            <figure>
              <img
                src={join.thumbnail || "https://placehold.co/600x400?text=Community+Event"}
                alt={join.title}
                className="h-48 w-full object-cover"
              />
            </figure>
            <div className="card-body">
              <span className="badge badge-primary badge-outline">{join.eventType}</span>
              <h2 className="card-title">{join.title}</h2>
              <p className="text-sm opacity-80">📍 {join.location}</p>
              <p className="text-sm opacity-80">📅 {formatDate(join.eventDate)}</p>
              <div className="card-actions mt-auto pt-3">
                <Link href={`/events/${join.eventId}`} className="btn btn-primary w-full">
                  View Event
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}