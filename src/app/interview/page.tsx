
"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useAuth } from "@/context/AuthContext";

const questions = [
  { category: "Frontend", question: "What is HTML?", answer: "HTML structures web pages." },
  { category: "Frontend", question: "What is CSS?", answer: "CSS styles web pages." },
  { category: "Frontend", question: "What is JavaScript?", answer: "JavaScript makes web pages interactive." },
  { category: "Frontend", question: "What is DOM?", answer: "DOM represents an HTML document." },
  { category: "Frontend", question: "What is responsive design?", answer: "It makes websites work on different screen sizes." },
  { category: "Frontend", question: "What is Flexbox?", answer: "Flexbox is a CSS layout system." },
  { category: "Frontend", question: "What is CSS Grid?", answer: "CSS Grid is a two-dimensional layout system." },
  { category: "Frontend", question: "What are semantic HTML elements?", answer: "They describe the meaning of content." },
  { category: "Frontend", question: "What is the difference between ID and class?", answer: "ID identifies an element; class can be reused." },
  { category: "Frontend", question: "What is an API?", answer: "An API allows software applications to communicate." },
  { category: "React", question: "What is React?", answer: "React is a JavaScript library for user interfaces." },
  { category: "React", question: "What are React Hooks?", answer: "Hooks let components use React features." },
  { category: "React", question: "What is useState?", answer: "useState manages component state." },
  { category: "React", question: "What is useEffect?", answer: "useEffect handles side effects." },
  { category: "React", question: "What are props?", answer: "Props pass data between components." },
  { category: "React", question: "What is JSX?", answer: "JSX lets us write HTML-like markup in JavaScript." },
  { category: "React", question: "What is a component?", answer: "A component is a reusable UI part." },
  { category: "React", question: "What is Virtual DOM?", answer: "It is a lightweight representation of the DOM." },
  { category: "React", question: "Why do we use keys?", answer: "Keys help React identify list items." },
  { category: "React", question: "What is conditional rendering?", answer: "It displays UI based on a condition." },
];

export default function Interview() {
  const { user } = useAuth();

  const [category, setCategory] = useState("Frontend");
  const [difficulty, setDifficulty] = useState("Beginner");
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const filteredQuestions = questions.filter(q => q.category === category);

  // Simple rule-based score, not AI evaluation
  const score = answers.reduce((total, item) => {
    const words = item.trim().split(/\s+/).filter(Boolean).length;
    return total + (words >= 10 ? 10 : words >= 5 ? 7 : words >= 2 ? 4 : 0);
  }, 0);

  const percentage = answers.length
    ? Math.round((score / (answers.length * 10)) * 100)
    : 0;

  const performance =
    percentage >= 80 ? "Excellent Work!" :
    percentage >= 60 ? "Good Performance!" :
    percentage >= 40 ? "Keep Practicing!" :
    "More Practice Needed";

  function startInterview() {
    setIndex(0);
    setAnswer("");
    setAnswers([]);
    setFinished(false);
    setMessage("");
    setStarted(true);
  }

  async function submitAnswer() {
    if (!answer.trim()) return;

    const updatedAnswers = [...answers, answer.trim()];
    setAnswers(updatedAnswers);
    setAnswer("");

    if (index === filteredQuestions.length - 1) {
      setFinished(true);
      await saveInterview(updatedAnswers);
    } else {
      setIndex(index + 1);
    }
  }

  async function saveInterview(finalAnswers: string[]) {
    if (!user) {
      setMessage("Please login to save your interview.");
      return;
    }

    setSaving(true);

    const finalScore = finalAnswers.reduce((total, item) => {
      const words = item.trim().split(/\s+/).filter(Boolean).length;
      return total + (words >= 10 ? 10 : words >= 5 ? 7 : words >= 2 ? 4 : 0);
    }, 0);

    try {
      await addDoc(collection(db, "interviews"), {
        userId: user.uid,
        userEmail: user.email,
        category,
        difficulty,
        answers: finalAnswers,
        totalQuestions: filteredQuestions.length,
        score: finalScore,
        percentage: Math.round((finalScore / (finalAnswers.length * 10)) * 100),
        createdAt: serverTimestamp(),
      });

      setMessage("Interview saved successfully!");
    } catch (error) {
      console.error("Firebase error:", error);
      setMessage("Interview completed, but saving failed. Check Firestore Rules.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-3xl rounded-2xl bg-slate-900 p-8">
        <h1 className="mb-2 text-3xl font-bold text-blue-400">
          Mock Interview
        </h1>
        <p className="mb-8 text-slate-400">
          Practice your interview skills with PrepZone.
        </p>

        {!started && (
          <div className="space-y-5">
            <div>
              <label className="mb-2 block">Interview Category</label>
              <select value={category} onChange={e => setCategory(e.target.value)}
                className="w-full rounded-lg bg-slate-800 p-3">
                <option value="Frontend">Frontend</option>
                <option value="React">React</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block">Difficulty Level</label>
              <select value={difficulty} onChange={e => setDifficulty(e.target.value)}
                className="w-full rounded-lg bg-slate-800 p-3">
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            <button onClick={startInterview}
              className="w-full rounded-lg bg-blue-600 p-3 font-bold hover:bg-blue-700">
              Start Interview
            </button>
          </div>
        )}

        {started && !finished && (
          <div>
            <p className="mb-4 text-blue-400">{category} | {difficulty}</p>
            <p className="mb-3 text-slate-400">
              Question {index + 1} of {filteredQuestions.length}
            </p>

            <div className="mb-3 h-2 rounded-full bg-slate-700">
              <div className="h-2 rounded-full bg-blue-500"
                style={{ width: `${((index + 1) / filteredQuestions.length) * 100}%` }} />
            </div>

            <h2 className="mb-6 text-2xl font-semibold">
              {filteredQuestions[index].question}
            </h2>

            <textarea value={answer} onChange={e => setAnswer(e.target.value)}
              placeholder="Type your answer here..." rows={6}
              className="w-full rounded-lg bg-slate-800 p-4 outline-none focus:ring-2 focus:ring-blue-500" />

            <button onClick={submitAnswer} disabled={!answer.trim() || saving}
              className="mt-5 w-full rounded-lg bg-blue-600 p-3 font-bold disabled:opacity-50">
              {index === filteredQuestions.length - 1 ? "Finish Interview" : "Next Question"}
            </button>
          </div>
        )}

        {finished && (
          <div>
            <h2 className="mb-4 text-2xl font-bold text-green-400">
              Interview Completed!
            </h2>

            <div className="mb-6 rounded-xl bg-slate-800 p-6 text-center">
              <p className="text-slate-400">Your Practice Score</p>
              <p className="my-2 text-5xl font-bold text-blue-400">
                {percentage}%
              </p>
              <p className="font-semibold text-green-400">{performance}</p>
              <p className="mt-2 text-slate-300">
                {score} / {answers.length * 10} points
              </p>
            </div>

            <p className="mb-3 text-slate-300">
              You answered {answers.length} questions.
            </p>

            {saving && <p className="text-blue-400">Saving interview...</p>}
            <p className="mb-5 text-green-400">{message}</p>

            {answers.map((item, i) => {
              const words = item.trim().split(/\s+/).filter(Boolean).length;
              const feedback = words >= 10 ? "Good answer length" :
                words >= 5 ? "Try adding more explanation" :
                "Give a more detailed answer";

              return (
                <div key={i} className="mb-4 rounded-lg bg-slate-800 p-4">
                  <p className="font-bold text-blue-400">
                    {filteredQuestions[i].question}
                  </p>
                  <p className="mt-2 text-slate-300">Your answer: {item}</p>
                  <p className="mt-3 text-sm text-yellow-300">
                    Feedback: {feedback}
                  </p>
                  <p className="mt-2 text-sm text-green-400">
                    Sample answer: {filteredQuestions[i].answer}
                  </p>
                </div>
              );
            })}

            <button onClick={startInterview}
              className="mt-4 rounded-lg bg-blue-600 px-6 py-3">
              Start Again
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
