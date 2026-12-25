
"use client";

import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setMessage("Account created successfully!");
    } catch (error) {
      setMessage("Signup failed. Check your details.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-5">
      <form onSubmit={handleSignup} className="w-full max-w-md bg-slate-900 p-8 rounded-2xl space-y-5">
        <h1 className="text-3xl font-bold text-blue-400 text-center">PrepZone</h1>
        <h2 className="text-2xl text-center">Create Account</h2>

        <input required value={name} onChange={e => setName(e.target.value)}
          placeholder="Full Name" className="w-full p-3 bg-slate-800 rounded-lg" />

        <input required type="email" value={email} onChange={e => setEmail(e.target.value)}
          placeholder="Email" className="w-full p-3 bg-slate-800 rounded-lg" />

        <input required type="password" minLength={6} value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Password (minimum 6 characters)"
          className="w-full p-3 bg-slate-800 rounded-lg" />

        <button className="w-full p-3 bg-blue-600 rounded-lg font-bold">
          Create Account
        </button>

        <p className="text-center text-sm">{message}</p>
        <p className="text-center">
          Already registered? <a href="/login" className="text-blue-400">Login</a>
        </p>
      </form>
    </main>
  );
}
