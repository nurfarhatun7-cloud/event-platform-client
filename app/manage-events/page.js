"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { formatDate } from "@/components/EventCard";

const eventTypes = ["Cleanup", "Plantation", "Donation", "Education", "Health Camp", "Other"];

export default function ManageEventsPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [tomorrow, setTomorrow] = useState("");

  const api = process.env.NEXT_PUBLIC_API_URL;

  useEffect(() => {
    setTomorrow(new Date(Date.now() + 86400000).toISOString().split("T")[0]);
  }, []);

  const loadEvents = async (email) => {
    try {
      const res = await fetch(`${api}/my-events?email=${encodeURIComponent(email)}`);
      setEvents(await res.json());
    } catch (error) {
      setEvents([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (isPending) return;
    if (!session) {
      router.push("/login");
      return;
    }
    loadEvents(session.user.email);
  }, [isPending, session]);

  const handleDelete = (id) => {
    toast(
      (t) => (
        <div className="flex flex-col gap-2">
          <p>Delete this event?</p>
          <div className="flex gap-2">
            <button
              className="btn btn-error btn-sm"
              onClick={async () => {
                toast.dismiss(t.id);
                const res = await fetch(
                  `${api}/events/${id}?email=${encodeURIComponent(session.user.email)}`,
                  { method: "DELETE" }
                );
                if (res.ok) {
                  toast.success("Event deleted");
                  loadEvents(session.user.email);
                } else {
                  toast.error("Could not delete the event");
                }
              }}
            >
              Yes, delete
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => toast.dismiss(t.id)}>
              Cancel
            </button>
          </div>
        </div>
      ),
      { duration: 8000 }
    );
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const updated = {
      title: formData.get("title").trim(),
      description: formData.get("description").trim(),
      eventType: formData.get("eventType"),
      thumbnail: formData.get("thumbnail").trim(),
      location: formData.get("location").trim(),
      eventDate: formData.get("eventDate"),
      userEmail: session.user.email,
    };

    if (updated.title.length < 5) {
      return toast.error("Title must be at least 5 characters long");
    }
    if (updated.description.length < 20) {
      return toast.error("Description must be at least 20 characters long");
    }
    if (updated.eventDate < tomorrow) {
      return toast.error("Event date must be in the future");
    }

    setSaving(true);
    try {
      const res = await fetch(`${api}/events/${editing._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Event updated successfully");
        setEditing(null);
        loadEvents(session.user.email);
      } else {
        toast.error(data.message || "Could not update the event");
      }
    } catch (error) {
      toast.error("Cannot reach the server. Please try again.");
    }
    setSaving(false);
  };

  if (isPending || loading) {
    return (
      <div className="flex justify-center py-32">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center">Manage Events</h1>
      <p className="text-center opacity-70 mt-2 mb-8">
        Update or delete the events you created.
      </p>

      {events.length === 0 && (
        <p className="text-center py-20 opacity-70">You have not created any event yet.</p>
      )}

      <div className="overflow-x-auto">
        {events.length > 0 && (
          <table className="table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Type</th>
                <th>Location</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => (
                <tr key={event._id}>
                  <td className="font-semibold">{event.title}</td>
                  <td>{event.eventType}</td>
                  <td>{event.location}</td>
                  <td>{formatDate(event.eventDate)}</td>
                  <td className="flex gap-2">
                    <button onClick={() => setEditing(event)} className="btn btn-primary btn-sm">
                      Update
                    </button>
                    <button onClick={() => handleDelete(event._id)} className="btn btn-error btn-sm">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {editing && (
        <div className="modal modal-open">
          <div className="modal-box max-w-2xl">
            <form onSubmit={handleUpdate} className="flex flex-col gap-2">
              <h2 className="text-2xl font-bold text-center">Update event</h2>

              <label className="label">Event title</label>
              <input name="title" defaultValue={editing.title} required className="input input-bordered w-full" />

              <label className="label">Description</label>
              <textarea name="description" defaultValue={editing.description} required rows={4} className="textarea textarea-bordered w-full" />

              <label className="label">Event type</label>
              <select name="eventType" defaultValue={editing.eventType} required className="select select-bordered w-full">
                {eventTypes.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>

              <label className="label">Thumbnail image URL</label>
              <input name="thumbnail" type="url" defaultValue={editing.thumbnail} required className="input input-bordered w-full" />

              <label className="label">Location</label>
              <input name="location" defaultValue={editing.location} required className="input input-bordered w-full" />

              <label className="label">Event date</label>
              <input name="eventDate" type="date" min={tomorrow} defaultValue={editing.eventDate} required className="input input-bordered w-full" />

              <div className="modal-action">
                <button type="button" onClick={() => setEditing(null)} className="btn btn-ghost">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="btn btn-primary">
                  {saving ? "Saving..." : "Save changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}