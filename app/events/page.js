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
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="flex flex-col gap-3">
              <div className="skeleton h-48 w-full"></div>
              <div className="skeleton h-5 w-2/3"></div>
              <div className="skeleton h-4 w-full"></div>
              <div className="skeleton h-10 w-full"></div>
            </div>
          ))}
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