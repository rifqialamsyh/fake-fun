import { Link } from "react-router";
import Ghost from "./Ghost.jsx";

export default function NavigationBar({ children, className = "" }) {
  return (
    <header className={`flex h-16 items-center justify-between gap-4 px-5 text-white md:px-10 ${className}`}>
      <Link to="/" className="flex items-center gap-2.5 text-lg font-bold">
        <Ghost className="h-9 w-9" />
        Fake Fun
      </Link>
      {children}
    </header>
  );
}
