import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-neutral text-neutral-content">
      <div className="max-w-6xl mx-auto px-4 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <h2 className="text-2xl font-bold text-primary">HelpingHands</h2>
          <p className="mt-3 text-sm opacity-80">
            A community platform where neighbours create, join and track social
            service events: clothes drives, plantations, clean-ups and more.
          </p>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Quick links</h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link href="/" className="hover:text-primary">Home</Link></li>
            <li><Link href="/events" className="hover:text-primary">Upcoming Events</Link></li>
            <li><Link href="/login" className="hover:text-primary">Login</Link></li>
            <li><Link href="/register" className="hover:text-primary">Register</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3">Contact</h3>
          <p className="text-sm opacity-80">Comilla, Chittagong, Bangladesh</p>
          <p className="text-sm opacity-80">hello@helpinghands.example</p>
          <div className="flex gap-4 mt-4">
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="hover:text-primary">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-primary">
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
                <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="text-center text-sm py-4 border-t border-neutral-content/20 opacity-70">
        © 2026 HelpingHands. All rights reserved.
      </div>
    </footer>
  );
}