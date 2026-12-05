"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { formatDate } from "@/components/EventCard";

export default function EventDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events/${id}`);
        if (res.ok) {
          setEvent(await res.json());
        }
      } catch (error) {
        setEvent(null);
      }
      setLoading(false);
    };
    loadEvent();
  }, [id]);

  const handleJoin = async () => {
    if (!session) {
      toast.error("Please log in to join this event");
      return router.push("/login");
    }

    setJoining(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/joins`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId: id,
          userEmail: session.user.email,
          userName: session.user.name,
        }),
      });
      const data = await res.json();

      if (res.ok) {
        toast.success("You have joined this event!");
      } else {
        toast.error(data.message || "Could not join the event");
      }
    } catch (error) {
      toast.error("Cannot reach the server. Please try again.");
    }
    setJoining(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center py-32">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  if (!event) {
    return <p className="text-center py-32 text-error">Event not found.</p>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <img
                src={event.thumbnail || "https://placehold.co/1200x600?text=Community+Event"}
        alt={event.title}
        className="w-full h-72 md:h-96 object-cover rounded-xl shadow"
      />

      <div className="mt-6">
        <span className="badge badge-primary badge-outline">{event.eventType}</span>
        <h1 className="text-3xl font-bold mt-3">{event.title}</h1>

        <div className="flex flex-wrap gap-6 mt-4 opacity-80">
          <p>📍 {event.location}</p>
          <p>📅 {formatDate(event.eventDate)}</p>
          <p>👤 Organised by {event.userEmail}</p>
        </div>

        <p className="mt-6 leading-relaxed">{event.description}</p>

        <button onClick={handleJoin} disabled={joining} className="btn btn-primary mt-8">
          {joining ? "Joining..." : "Join Event"}
        </button>
      </div>
    </div>
  );
}