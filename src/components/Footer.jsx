import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="flex flex-col gap-3 bg-ink px-5 py-8 text-sm text-white md:flex-row md:items-center md:justify-between md:px-10">
      <p>A joke generator. Not connected to Strava, and no good for winning bets.</p>
      <Link to="/termsofservice" className="font-semibold underline underline-offset-4">
        Terms of Service
      </Link>
    </footer>
  );
}
