
"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";

type Interview = {
  id: string;
  category: string;
  percentage?: number;
  answers?: string[];
  createdAt?: { toDate: () => Date } | null;
};

export default function Feedback() {
  const { user } = useAuth();
  const [records, setRecords] = useState<Interview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFeedback() {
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

        data.sort((a, b) =>
          (b.createdAt?.toDate().getTime() || 0) -
          (a.createdAt?.toDate().getTime() || 0)
        );

        setRecords(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadFeedback();
  }, [user]);

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-2 text-3xl font-bold text-blue-400">
          Interview Feedback
        </h1>
        <p className="mb-8 text-slate-400">
          Review your practice performance and improve your answers.
        </p>

        {loading && <p>Loading feedback...</p>}

        {!loading && !user && (
          <p>Please login to view feedback.</p>
        )}

        {!loading && user && records.length === 0 && (
          <div className="rounded-xl bg-slate-900 p-8">
            No interview feedback available yet.
          </div>
        )}

        <div className="space-y-5">
          {records.map(record => {
            const percentage = record.percentage ?? 0;

            return (
              <div key={record.id} className="rounded-xl bg-slate-900 p-6">
                <div className="flex flex-wrap justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold">{record.category}</h2>
                    <p className="mt-1 text-slate-400">
                      {record.createdAt
                        ? record.createdAt.toDate().toLocaleDateString()
                        : "Date unavailable"}
                    </p>
                  </div>

                  <p className="text-3xl font-bold text-blue-400">
                    {percentage}%
                  </p>
                </div>

                <div className="mt-5 h-3 rounded-full bg-slate-700">
                  <div
                    className="h-3 rounded-full bg-blue-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                <div className="mt-5 rounded-lg bg-slate-800 p-4">
                  <h3 className="font-bold text-green-400">
                    Performance Review
                  </h3>
                  <p className="mt-2 text-slate-300">
                    {percentage >= 80
                      ? "Excellent practice result. Continue improving your technical explanations."
                      : percentage >= 60
                      ? "Good progress. Add more relevant details to your answers."
                      : percentage >= 40
                      ? "Keep practicing. Review the concepts and explain them in your own words."
                      : "Spend more time revising fundamentals and practising complete answers."}
                  </p>
                </div>

                <p className="mt-4 text-sm text-slate-400">
                  Feedback is based on answer length and practice score, not AI evaluation.
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
