"use client";

import { useMemo, useState } from "react";
import { allMoodTags, duas } from "../../data/duas";

export default function DuasPage() {
  const [search, setSearch] = useState("");
  const [selectedMood, setSelectedMood] = useState("");

  const filteredDuas = useMemo(() => {
    const query = search.toLowerCase().trim();

    return duas.filter((dua) => {
      const matchesMood = selectedMood
        ? dua.moods.includes(selectedMood.toLowerCase())
        : true;

      const matchesSearch =
        !query ||
        dua.title.toLowerCase().includes(query) ||
        dua.meaning.toLowerCase().includes(query) ||
        dua.transliteration.toLowerCase().includes(query) ||
        dua.moods.some((m) => m.includes(query));

      return matchesMood && matchesSearch;
    });
  }, [search, selectedMood]);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#065f46_0%,_#022c22_45%,_#021c15_100%)] px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm uppercase tracking-[0.3em] text-emerald-200">
              Duas by mood
            </p>
            <h1 className="text-4xl font-semibold">A gentle collection for the heart</h1>
            <p className="mt-3 max-w-2xl leading-8 text-emerald-100/85">
              Search by feeling, season, or need — and return to words that soften
              the heart.
            </p>
          </div>

          <div className="flex gap-3">
            <a
              href="/"
              className="rounded-2xl border border-emerald-200/60 px-5 py-3 text-white hover:bg-white/10"
            >
              ← Back Home
            </a>
            <a
              href="/chat"
              className="rounded-2xl bg-white px-5 py-3 font-semibold text-emerald-950"
            >
              Talk to Sakoon
            </a>
          </div>
        </div>

        <div className="mb-8 rounded-[2rem] border border-white/10 bg-white/10 p-6">
          <div className="grid gap-4 md:grid-cols-[1.3fr_1fr]">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by mood, title, or meaning..."
              className="rounded-2xl border border-emerald-700 bg-emerald-950/70 px-4 py-4 text-white outline-none"
            />

            <select
              value={selectedMood}
              onChange={(e) => setSelectedMood(e.target.value)}
              className="rounded-2xl border border-emerald-700 bg-emerald-950/70 px-4 py-4 text-white outline-none"
            >
              <option value="">All moods</option>
              {allMoodTags.map((mood) => (
                <option key={mood} value={mood}>
                  {mood}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            {allMoodTags.slice(0, 18).map((mood) => (
              <button
                key={mood}
                onClick={() => setSelectedMood(mood === selectedMood ? "" : mood)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  selectedMood === mood
                    ? "bg-white text-emerald-950"
                    : "border border-white/10 bg-white/10 text-emerald-50 hover:bg-white/15"
                }`}
              >
                {mood}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6">
          {filteredDuas.map((dua) => (
            <div
              key={dua.id}
              className="rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur-xl"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="mb-2 text-sm uppercase tracking-[0.25em] text-emerald-200">
                    {dua.moods.join(" • ")}
                  </p>
                  <h2 className="text-2xl font-semibold">{dua.title}</h2>
                </div>

                <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-emerald-100">
                  {dua.source}
                </span>
              </div>

              <div className="rounded-[1.6rem] bg-emerald-950/50 p-6">
                <p
                  dir="rtl"
                  className="mb-5 text-right text-3xl leading-[3rem] text-emerald-50 sm:text-4xl"
                >
                  {dua.arabic}
                </p>

                <p className="mb-3 italic text-emerald-200">
                  {dua.transliteration}
                </p>

                <p className="leading-8 text-emerald-50/90">{dua.meaning}</p>

                {dua.notes && (
                  <div className="mt-5 rounded-2xl bg-white/5 p-4">
                    <p className="text-sm uppercase tracking-[0.25em] text-emerald-300">
                      Gentle note
                    </p>
                    <p className="mt-2 leading-7 text-emerald-50/85">{dua.notes}</p>
                  </div>
                )}
              </div>
            </div>
          ))}

          {filteredDuas.length === 0 && (
            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-10 text-center text-emerald-100">
              No duas matched that search yet.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}