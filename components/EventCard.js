import Link from "next/link";

export const formatDate = (dateString) =>
  new Date(dateString).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export default function EventCard({ event }) {
  return (
    <div className="card bg-base-100 shadow-md h-full">
      <figure>
        <img
                    src={event.thumbnail || "https://placehold.co/600x400?text=Community+Event"}
          alt={event.title}
          className="h-48 w-full object-cover"
        />
      </figure>
      <div className="card-body">
        <span className="badge badge-primary badge-outline">{event.eventType}</span>
        <h2 className="card-title">{event.title}</h2>
        <p className="text-sm opacity-80">📍 {event.location}</p>
        <p className="text-sm opacity-80">📅 {formatDate(event.eventDate)}</p>
        <div className="card-actions mt-auto pt-3">
          <Link href={`/events/${event._id}`} className="btn btn-primary w-full">
            View Event
          </Link>
        </div>
      </div>
    </div>
  );
}