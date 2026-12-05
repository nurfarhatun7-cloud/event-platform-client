"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const eventTypes = ["Cleanup", "Plantation", "Donation", "Education", "Health Camp", "Other"];

export default function CreateEventPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [loading, setLoading] = useState(false);
  const [tomorrow, setTomorrow] = useState("");

  useEffect(() => {
    setTomorrow(new Date(Date.now() + 86400000).toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/login");
    }
  }, [isPending, session, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const eventData = {
      title: formData.get("title").trim(),
      description: formData.get("description").trim(),
      eventType: formData.get("eventType"),
      thumbnail: formData.get("thumbnail").trim(),
      location: formData.get("location").trim(),
      eventDate: formData.get("eventDate"),
      userEmail: session.user.email,
    };

    if (eventData.title.length < 5) {
      return toast.error("Title must be at least 5 characters long");
    }
    if (eventData.description.length < 20) {
      return toast.error("Description must be at least 20 characters long");
    }
    if (eventData.eventDate < tomorrow) {
      return toast.error("Event date must be in the future");
    }

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(eventData),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Could not create the event");
      } else {
        toast.success("Event created successfully!");
        router.push("/events");
      }
    } catch (error) {
      toast.error("Cannot reach the server. Please try again.");
    }
    setLoading(false);
  };

  if (isPending || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="bg-base-200 px-4 py-10">
      <div className="card max-w-2xl mx-auto bg-base-100 shadow-xl">
        <form onSubmit={handleSubmit} className="card-body">
          <h1 className="text-3xl font-bold text-center">Create a new event</h1>
          <p className="text-center text-sm opacity-70">
            Organise a social service event for your community.
          </p>

          <label className="label">Event title</label>
          <input name="title" type="text" required className="input input-bordered w-full" placeholder="Winter clothes distribution" />

          <label className="label">Description</label>
          <textarea name="description" required rows={4} className="textarea textarea-bordered w-full" placeholder="Tell people what the event is about and how they can help" />

          <label className="label">Event type</label>
          <select name="eventType" required defaultValue="" className="select select-bordered w-full">
            <option value="" disabled>Choose a type</option>
            {eventTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          <label className="label">Thumbnail image URL</label>
          <input name="thumbnail" type="url" required className="input input-bordered w-full" placeholder="https://..." />

          <label className="label">Location</label>
          <input name="location" type="text" required className="input input-bordered w-full" placeholder="Mirpur 10, Dhaka" />

          <label className="label">Event date</label>
          <input name="eventDate" type="date" min={tomorrow} required className="input input-bordered w-full" />

          <button type="submit" disabled={loading} className="btn btn-primary mt-4">
            {loading ? "Creating..." : "Create event"}
          </button>
        </form>
      </div>
    </div>
  );
}