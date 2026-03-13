export default function HomePage() {
  const moods = [
    "Anxious",
    "Disconnected",
    "Heavy-hearted",
    "Hopeful",
    "Grateful",
    "Tired",
    "Lonely",
    "Overwhelmed",
  ];

  const features = [
    {
      title: "Gentle Conversations",
      text: "Talk through what is sitting on your heart with calm, faith-centered support.",
      badge: "AI Companion",
      icon: "💬",
    },
    {
      title: "Duas by Mood",
      text: "Find meaningful duas when your own words feel too tired or too heavy.",
      badge: "Emotional Support",
      icon: "🤲",
    },
    {
      title: "Reflect & Reset",
      text: "Pause, journal softly, and reconnect with intention.",
      badge: "Heart Check-in",
      icon: "🌿",
    },
    {
      title: "Daily Reminder",
      text: "Return to a grounding ayah or reminder that helps settle the soul.",
      badge: "Daily Nourishment",
      icon: "☾",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_#065f46_0%,_#022c22_45%,_#021c15_100%)] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="absolute top-40 right-10 h-80 w-80 rounded-full bg-teal-300/10 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-72 w-72 rounded-full bg-emerald-200/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-8">
        <nav className="mb-14 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/10 px-3 py-2 text-lg shadow-lg shadow-black/10">
              ☾
            </div>
            <div>
              <p className="text-2xl font-semibold tracking-tight">Sakoon</p>
              <p className="text-sm text-emerald-200">A gentle digital companion</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="/"
              className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-emerald-100 transition hover:bg-white/10"
            >
              Home
            </a>
            <a
              href="/chat"
              className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-emerald-100 transition hover:bg-white/10"
            >
              Talk
            </a>
            <a
              href="/duas"
              className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-emerald-100 transition hover:bg-white/10"
            >
              Duas
            </a>
          </div>
        </nav>

        <section className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.95fr]">
          <div>
            <p className="mb-5 text-sm uppercase tracking-[0.35em] text-emerald-200/90">
              Your digital spiritual companion
            </p>

            <h1 className="max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl">
              A peaceful space
              <br />
              to return to
              <br />
              your heart.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-emerald-100/90">
              Sakoon is a gentle Islamic wellness space where you can talk, reflect,
              breathe, explore duas by mood, and feel held in a softer kind of support.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/chat"
                className="rounded-2xl bg-white px-7 py-4 font-semibold text-emerald-950 shadow-xl shadow-black/10 transition hover:scale-[1.02]"
              >
                Start Conversation
              </a>
              <a
                href="/duas"
                className="rounded-2xl border border-emerald-100/60 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
              >
                Explore Duas
              </a>
            </div>

            <div className="mt-12">
              <p className="mb-4 text-sm font-medium text-emerald-200">
                How are you arriving today?
              </p>

              <div className="flex flex-wrap gap-3">
                {moods.map((mood) => (
                  <a
                    key={mood}
                    href={`/duas?mood=${encodeURIComponent(mood.toLowerCase())}`}
                    className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-emerald-50 transition hover:bg-white/15"
                  >
                    {mood}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-2xl shadow-black/20 backdrop-blur-xl">
            <div className="mb-5 rounded-3xl border border-white/10 bg-emerald-900/40 p-5">
              <p className="mb-3 text-sm text-emerald-200">Today’s gentle reminder</p>
              <p className="text-xl leading-9 text-emerald-50">
                “And He found you lost and guided you.”
              </p>
              <p className="mt-3 text-sm text-emerald-200">Surah Ad-Duha 93:7</p>
            </div>

            <div className="mb-5 rounded-3xl bg-white p-5 text-emerald-950">
              <p className="mb-3 text-sm font-medium">Where would you like to go?</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="/chat"
                  className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium"
                >
                  Talk
                </a>
                <a
                  href="/duas"
                  className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium"
                >
                  Duas
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="mb-2 text-sm text-emerald-200">Sakoon promise</p>
              <p className="leading-8 text-emerald-50">
                You do not need perfect words to return. Just begin where you are.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-24">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-200">
              What Sakoon can hold
            </p>
            <h2 className="mt-3 text-3xl font-semibold">A softer digital experience for the heart</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-[1.8rem] border border-white/10 bg-white/10 p-6 backdrop-blur-xl"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-2xl">{feature.icon}</span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-emerald-100">
                    {feature.badge}
                  </span>
                </div>
                <h3 className="mb-3 text-xl font-semibold">{feature.title}</h3>
                <p className="leading-7 text-emerald-100/85">{feature.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-8">
            <p className="mb-3 text-sm uppercase tracking-[0.25em] text-emerald-200">
              How it works
            </p>
            <h3 className="mb-5 text-3xl font-semibold">A calm flow, not a cluttered one</h3>
            <div className="space-y-4 text-emerald-50/90">
              <p>1. Start with a feeling, thought, or question.</p>
              <p>2. Let Sakoon respond gently and conversationally.</p>
              <p>3. Explore duas, reflect, and keep returning softly.</p>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/10 to-emerald-400/5 p-8">
            <p className="mb-3 text-sm uppercase tracking-[0.25em] text-emerald-200">
              A quiet promise
            </p>
            <h3 className="mb-4 text-3xl font-semibold">
              You do not need perfect words to reconnect.
            </h3>
            <p className="max-w-xl leading-8 text-emerald-50/90">
              Sakoon was designed to feel like a soft place to land when thoughts feel messy,
              the heart feels distant, or you simply need a small reminder to come back.
            </p>
          </div>
        </section>

        <section className="mt-24 pb-10 text-center">
          <h3 className="text-3xl font-semibold">Begin where you are.</h3>
          <p className="mx-auto mt-4 max-w-2xl leading-8 text-emerald-100/85">
            Start with a thought, a sigh, a feeling, or even just one word.
          </p>
          <a
            href="/chat"
            className="mt-8 inline-flex rounded-2xl bg-white px-8 py-4 font-semibold text-emerald-950 shadow-xl shadow-black/10 transition hover:scale-[1.02]"
          >
            Begin with Sakoon
          </a>
        </section>
      </div>
    </main>
  );
}