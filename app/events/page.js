"use client";

import { useEffect, useState } from "react";
import EventCard from "@/components/EventCard";

export default function UpcomingEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`);
        const data = await res.json();
        setEvents(data);
      } catch (error) {
        setFailed(true);
      }
      setLoading(false);
    };
    loadEvents();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center">Upcoming Events</h1>
      <p className="text-center opacity-70 mt-2 mb-8">
        Find a cause near you and lend a hand.
      </p>

      {loading && (
        <div className="flex justify-center py-20">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      )}

      {failed && (
        <p className="text-center text-error py-20">
          Could not load events. Please try again later.
        </p>
      )}

      {!loading && !failed && events.length === 0 && (
        <p className="text-center py-20 opacity-70">
          No upcoming events yet. Be the first to create one!
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event._id} event={event} />
        ))}
      </div>
    </div>
  );
}