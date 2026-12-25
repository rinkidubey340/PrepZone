
export default function Home() {
  const features = [
    {
      title: "Mock Interviews",
      description: "Practice interview questions and improve your confidence.",
    },
    {
      title: "AI Feedback",
      description: "Get feedback to understand and improve your answers.",
    },
    {
      title: "Track Progress",
      description: "Monitor your interview preparation journey.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">

      {/* Hero Section */}
      <section className="flex min-h-[480px] flex-col items-center justify-center px-5 text-center">

        <p className="mb-4 text-sm text-blue-400">
          AI POWERED INTERVIEW PLATFORM
        </p>

        <h1 className="text-4xl font-bold md:text-6xl">
          Prepare Smarter.
          <br />
          <span className="text-blue-400">
            Interview Better.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-slate-400">
          Practice mock interviews and improve your skills with PrepZone.
        </p>

        <a
          href="/signup"
          className="mt-8 rounded-lg bg-blue-600 px-8 py-3 font-semibold hover:bg-blue-700"
        >
          Get Started
        </a>
      </section>

      {/* Features Section */}
      <section className="px-6 py-10">

        <h2 className="mb-10 text-center text-3xl font-bold">
          Our Features
        </h2>

        <div className="grid gap-5 md:grid-cols-3">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-slate-700 bg-slate-900 p-7"
            >
              <h3 className="mb-3 text-xl font-bold text-blue-400">
                {feature.title}
              </h3>

              <p className="text-slate-400">
                {feature.description}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center text-slate-400">
        © 2026 PrepZone. All rights reserved.
      </footer>

    </main>
  );
}
