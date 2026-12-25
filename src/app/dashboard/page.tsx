
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";

type Interview = {
  id: string;
  category: string;
  score?: number;
  percentage?: number;
  createdAt?: { toDate: () => Date } | null;
};

export default function Dashboard() {
  const { user, loading, logout } = useAuth();

  const [records, setRecords] = useState<Interview[]>([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    async function loadData() {
      if (!user) {
        setFetching(false);
        return;
      }

      try {
        const q = query(
          collection(db, "interviews"),
          where("userId", "==", user.uid)
        );

        const snapshot = await getDocs(q);

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Interview[];

        data.sort((a, b) => {
          const dateA = a.createdAt?.toDate().getTime() || 0;
          const dateB = b.createdAt?.toDate().getTime() || 0;
          return dateB - dateA;
        });

        setRecords(data);
      } catch (error) {
        console.error("Dashboard error:", error);
      } finally {
        setFetching(false);
      }
    }

    loadData();
  }, [user]);

  if (loading || fetching) {
    return (
      <main className="min-h-screen bg-slate-950 p-10 text-white">
        Loading Dashboard...
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-slate-950 p-10 text-center text-white">
        <h1 className="mb-4 text-3xl font-bold">Please Login</h1>
        <Link href="/login" className="rounded-lg bg-blue-600 px-6 py-3">
          Login
        </Link>
      </main>
    );
  }

  const total = records.length;

  const average = total
    ? Math.round(
        records.reduce((sum, item) => sum + (item.percentage ?? 0), 0) / total
      )
    : 0;

  const best = total
    ? Math.max(...records.map((item) => item.percentage ?? 0))
    : 0;

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-6xl">

        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-blue-400">PREPZONE DASHBOARD</p>
            <h1 className="mt-2 text-3xl font-bold">
              Welcome Back!
            </h1>
            <p className="mt-2 text-slate-400">{user.email}</p>
          </div>

          <button
            onClick={logout}
            className="rounded-lg border border-red-500 px-5 py-2 text-red-400 hover:bg-red-500 hover:text-white"
          >
            Logout
          </button>
        </div>

        <div className="mb-8 grid gap-5 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-900 p-6">
            <p className="text-slate-400">Total Interviews</p>
            <h2 className="mt-3 text-4xl font-bold text-blue-400">
              {total}
            </h2>
          </div>

          <div className="rounded-xl bg-slate-900 p-6">
            <p className="text-slate-400">Average Score</p>
            <h2 className="mt-3 text-4xl font-bold text-green-400">
              {average}%
            </h2>
          </div>

          <div className="rounded-xl bg-slate-900 p-6">
            <p className="text-slate-400">Best Performance</p>
            <h2 className="mt-3 text-4xl font-bold text-purple-400">
              {best}%
            </h2>
          </div>
        </div>

        <div className="mb-8 rounded-xl bg-gradient-to-r from-blue-900 to-indigo-900 p-8">
          <h2 className="text-2xl font-bold">
            Ready for Your Next Interview?
          </h2>
          <p className="mt-2 text-slate-200">
            Practice regularly and improve your interview skills.
          </p>

          <Link
            href="/interview"
            className="mt-5 inline-block rounded-lg bg-white px-6 py-3 font-bold text-blue-900 hover:bg-slate-200"
          >
            Start New Interview
          </Link>
        </div>

        <div className="rounded-xl bg-slate-900 p-6">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold">Recent Interviews</h2>
            <Link href="/history" className="text-blue-400 hover:underline">
              View All
            </Link>
          </div>

          {records.length === 0 ? (
            <p className="text-slate-400">
              No interviews completed yet.
            </p>
          ) : (
            <div className="space-y-4">
              {records.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-800 p-4"
                >
                  <div>
                    <h3 className="font-semibold">{item.category}</h3>
                    <p className="text-sm text-slate-400">
                      {item.createdAt
                        ? item.createdAt.toDate().toLocaleDateString()
                        : "Date unavailable"}
                    </p>
                  </div>

                  <p className="text-xl font-bold text-green-400">
                    {item.percentage ?? 0}%
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </main>
  );
}
