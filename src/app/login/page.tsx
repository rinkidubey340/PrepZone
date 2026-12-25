
"use client";

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/dashboard");
    } catch {
      setMessage("Invalid email or password.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-5">
      <form onSubmit={handleLogin} className="w-full max-w-md bg-slate-900 p-8 rounded-2xl space-y-5">
        <h1 className="text-3xl font-bold text-blue-400 text-center">PrepZone</h1>
        <h2 className="text-2xl text-center">Welcome Back</h2>

        <input
          required type="email" placeholder="Email"
          value={email} onChange={e => setEmail(e.target.value)}
          className="w-full p-3 bg-slate-800 rounded-lg"
        />

        <input
          required type="password" placeholder="Password"
          value={password} onChange={e => setPassword(e.target.value)}
          className="w-full p-3 bg-slate-800 rounded-lg"
        />

        <button className="w-full p-3 bg-blue-600 rounded-lg font-bold">
          Login
        </button>

        <p className="text-center text-red-400">{message}</p>

        <p className="text-center">
          New user? <a href="/signup" className="text-blue-400">Sign Up</a>
        </p>
      </form>
    </main>
  );
}
