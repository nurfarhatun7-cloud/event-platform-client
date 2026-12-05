"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import EventCard from "@/components/EventCard";

const features = [
  { icon: "🤝", title: "Join in one click", text: "Find a cause near you and sign up in seconds." },
  { icon: "📍", title: "Local events", text: "Clothes drives, plantations and clean-ups in your own area." },
  { icon: "📝", title: "Create your own", text: "Organise an event and invite your neighbours to help." },
  { icon: "📅", title: "Track what you joined", text: "See every event you signed up for, sorted by date." },
];

const gallery = [
  "https://picsum.photos/seed/helping1/600/400",
  "https://picsum.photos/seed/helping2/600/400",
  "https://picsum.photos/seed/helping3/600/400",
  "https://picsum.photos/seed/helping4/600/400",
  "https://picsum.photos/seed/helping5/600/400",
  "https://picsum.photos/seed/helping6/600/400",
];

export default function HomePage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events?limit=6`);
        setEvents(await res.json());
      } catch (error) {
        setEvents([]);
      }
      setLoading(false);
    };
    loadEvents();
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    toast.success("Thank you for subscribing to our newsletter!");
    e.target.reset();
  };

  return (
    <div>
      <section className="hero min-h-[70vh] bg-base-200">
        <div className="hero-content text-center px-4">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold">Small acts. Big change.</h1>
            <p className="py-6 text-lg opacity-80">
              Join social service events in your neighbourhood, or start one yourself.
              Together we can warm a family, plant a tree and clean a street.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/events" className="btn btn-primary">Explore events</Link>
              <Link href="/create-event" className="btn btn-outline btn-primary">Create an event</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center">Why HelpingHands</h2>
        <p className="text-center opacity-70 mt-2 mb-10">Everything you need to do good, together.</p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="card bg-base-100 shadow-md">
              <div className="card-body items-center text-center">
                <div className="text-4xl">{feature.icon}</div>
                <h3 className="card-title">{feature.title}</h3>
                <p className="text-sm opacity-80">{feature.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-base-200 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center">Recent upcoming events</h2>
          <p className="text-center opacity-70 mt-2 mb-10">The next events that need your help.</p>

          {loading && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="flex flex-col gap-3">
                  <div className="skeleton h-48 w-full"></div>
                  <div className="skeleton h-5 w-2/3"></div>
                  <div className="skeleton h-4 w-full"></div>
                  <div className="skeleton h-10 w-full"></div>
                </div>
              ))}
            </div>
          )}

          {!loading && events.length === 0 && (
            <p className="text-center opacity-70">No upcoming events yet. Be the first to create one!</p>
          )}

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/events" className="btn btn-primary">See all events</Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center">Our community in action</h2>
        <p className="text-center opacity-70 mt-2 mb-10">Moments from events that made a difference.</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {gallery.map((src, index) => (
            <img key={src} src={src} alt={`Community service moment ${index + 1}`} className="h-48 md:h-60 w-full object-cover rounded-xl" />
          ))}
        </div>
      </section>

      <section className="bg-primary text-primary-content py-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold">Stay in the loop</h2>
          <p className="mt-2 opacity-90">Get new events from your area in your inbox every week.</p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 mt-6 justify-center">
            <input type="email" required placeholder="Your email address" className="input input-bordered text-base-content w-full sm:max-w-xs" />
            <button type="submit" className="btn btn-neutral">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
}