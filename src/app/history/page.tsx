
"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";

type Interview = {
  id: string;
  category: string;
  difficulty: string;
  score?: number;
  percentage?: number;
  totalQuestions?: number;
  createdAt?: { toDate: () => Date } | null;
};

export default function History() {
  const { user } = useAuth();
  const [records, setRecords] = useState<Interview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadHistory() {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const q = query(
          collection(db, "interviews"),
          where("userId", "==", user.uid)
        );

        const snapshot = await getDocs(q);

        const data = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        })) as Interview[];

        data.sort((a, b) => {
          const dateA = a.createdAt?.toDate().getTime() || 0;
          const dateB = b.createdAt?.toDate().getTime() || 0;
          return dateB - dateA;
        });

        setRecords(data);
      } catch (err) {
        console.error(err);
        setError("Unable to load interview history. Check Firestore Rules.");
      } finally {
        setLoading(false);
      }
    }

    loadHistory();
  }, [user]);

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-2 text-3xl font-bold text-blue-400">
          Interview History
        </h1>
        <p className="mb-8 text-slate-400">
          Track your previous interview practice sessions.
        </p>

        {loading && <p>Loading history...</p>}

        {!loading && !user && (
          <p>Please login to view your history.</p>
        )}

        {error && <p className="text-red-400">{error}</p>}

        {!loading && user && records.length === 0 && (
          <div className="rounded-xl bg-slate-900 p-8 text-center">
            <h2 className="text-xl font-semibold">No Interviews Yet</h2>
            <p className="mt-2 text-slate-400">
              Complete your first mock interview to see it here.
            </p>
          </div>
        )}

        <div className="space-y-4">
          {records.map((item) => (
            <div key={item.id} className="rounded-xl bg-slate-900 p-6">
              <div className="flex flex-wrap justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold">{item.category}</h2>
                  <p className="mt-1 text-slate-400">
                    Difficulty: {item.difficulty}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {item.createdAt
                      ? item.createdAt.toDate().toLocaleString()
                      : "Date unavailable"}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-3xl font-bold text-blue-400">
                    {item.percentage ?? 0}%
                  </p>
                  <p className="text-sm text-slate-400">
                    {item.score ?? 0} points
                  </p>
                  <p className="text-sm text-slate-400">
                    {item.totalQuestions ?? 0} questions
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
