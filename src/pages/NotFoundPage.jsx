import { Link } from "react-router";
import Ghost from "../components/Ghost.jsx";

export default function NotFoundPage() {
  return (
    <main className="grid min-h-dvh place-content-center justify-items-center gap-5 bg-track p-6 text-center text-white">
      <title>Page not found | Fake Fun</title>
      <Ghost className="h-28" />
      <h1 className="text-3xl font-bold">This page is fake too</h1>
      <p>There's nothing at this address.</p>
      <Link to="/" className="btn bg-flare text-ink">
        Go to the start
      </Link>
    </main>
  );
}
