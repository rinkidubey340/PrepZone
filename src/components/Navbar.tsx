
"use client";

import Link from "next/link";

export default function Navbar() {
  const links = [
    ["Home", "/"],
    ["Dashboard", "/dashboard"],
    ["Interview", "/interview"],
    ["History", "/history"],
    ["Feedback", "/feedback"],
    ["Profile", "/profile"],
  ];

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 p-5 text-white border-b border-slate-700">
      <Link href="/" className="text-2xl font-bold text-blue-400">
        PrepZone
      </Link>

      <div className="flex flex-wrap gap-4">
        {links.map(([name, path]) => (
          <Link key={path} href={path} className="hover:text-blue-400">
            {name}
          </Link>
        ))}
        <Link href="/login" className="text-blue-400">Login</Link>
      </div>
    </nav>
  );
}
