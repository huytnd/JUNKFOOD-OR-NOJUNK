"use client";

import { useMemo, useState } from "react";
import { classifyFood, exampleFoods } from "@/lib/foodClassifier";

export default function HomePage() {
  const [food, setFood] = useState("");
  const trimmedFood = food.trim();

  const result = useMemo(() => classifyFood(trimmedFood), [trimmedFood]);

  return (
    <main className="min-h-screen bg-cream bg-hero-grid px-4 py-10 text-ink sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <section className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-card backdrop-blur md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <span className="inline-flex rounded-full bg-coral/10 px-4 py-2 text-sm font-semibold text-coral">
                Beginner-friendly food checker
              </span>

              <div className="space-y-4">
                <h1 className="max-w-xl text-4xl font-black tracking-tight sm:text-5xl">
                  Junk or No
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-600">
                  Type a food item, press a sample button, and this app will give
                  you a simple answer: junk food or not junk food.
                </p>
              </div>

              <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4 sm:p-5">
                <label
                  htmlFor="food"
                  className="mb-3 block text-sm font-semibold uppercase tracking-[0.2em] text-slate-500"
                >
                  Food name
                </label>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="food"
                    type="text"
                    value={food}
                    onChange={(event) => setFood(event.target.value)}
                    placeholder="Try pizza, apple, chips, salad..."
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-base outline-none transition focus:border-coral focus:ring-4 focus:ring-coral/15"
                  />
                  <button
                    type="button"
                    onClick={() => setFood("")}
                    className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
                  >
                    Clear
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {exampleFoods.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setFood(item)}
                      className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-coral hover:text-coral"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[1.75rem] bg-slate-900 p-6 text-white">
              <div className="space-y-4">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">
                  Result
                </p>

                {trimmedFood ? (
                  <>
                    <div
                      className={`inline-flex rounded-full px-4 py-2 text-sm font-bold ${
                        result.isJunk
                          ? "bg-coral/20 text-orange-200"
                          : "bg-mint/20 text-emerald-200"
                      }`}
                    >
                      {result.badge}
                    </div>
                    <h2 className="text-3xl font-black leading-tight">
                      {trimmedFood} is {result.isJunk ? "junk food" : "not junk food"}.
                    </h2>
                    <p className="text-base leading-7 text-slate-300">
                      {result.reason}
                    </p>
                  </>
                ) : (
                  <>
                    <div className="inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-slate-200">
                      Waiting for input
                    </div>
                    <h2 className="text-3xl font-black leading-tight">
                      Enter a food to get started.
                    </h2>
                    <p className="text-base leading-7 text-slate-300">
                      The app uses a simple list of common foods plus a few keyword
                      rules, so it is easy to understand and beginner friendly.
                    </p>
                  </>
                )}
              </div>

              <div className="mt-8 grid gap-3 rounded-[1.25rem] bg-white/5 p-4 text-sm text-slate-300">
                <div>
                  <span className="font-semibold text-white">How it works:</span>{" "}
                  foods with lots of sugar, salt, or heavy processing are marked as
                  junk food.
                </div>
                <div>
                  <span className="font-semibold text-white">Friendly note:</span>{" "}
                  some foods can depend on ingredients and portion size, so this is
                  a simple learning app instead of a medical tool.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <InfoCard
            title="Fast to use"
            text="Type a name or tap an example chip to test the classifier right away."
          />
          <InfoCard
            title="Easy to read"
            text="The app explains why a food is considered junk food or not."
          />
          <InfoCard
            title="Easy to learn from"
            text="All of the logic lives in one helper file, which makes it great for beginners."
          />
        </section>
      </div>
    </main>
  );
}

function InfoCard({ title, text }) {
  return (
    <article className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-card">
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
    </article>
  );
}
