import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Clock3, Star } from "lucide-react";
import LandingNav from "@/components/landing/LandingNav";
import LandingFooter from "@/components/landing/LandingFooter";
import StoryCard from "@/components/stories/StoryCard";
import { RATING, STORIES } from "@/lib/stories";
import { returnToSearch, safeReturnTo } from "@/lib/authReturnTo";

export const Route = createFileRoute("/stories/")({
  head: () => ({
    meta: [
      { title: "Borrower stories · PHLEND" },
      {
        name: "description",
        content:
          "Read how PHLEND borrowers used their credit line: store owners, delivery riders, freelancers, teachers and market vendors across the Philippines.",
      },
    ],
  }),
  component: StoriesPage,
});

function StoriesPage() {
  const returnTo = safeReturnTo();
  const [active, setActive] = useState("All");

  const categories = ["All", ...Array.from(new Set(STORIES.map((story) => story.category)))];
  const featured = STORIES[0];
  const list =
    active === "All" ? STORIES.slice(1) : STORIES.filter((story) => story.category === active);

  return (
    <div className="min-h-screen bg-white font-body text-[#0B1B33]">
      <LandingNav />

      <main>
        <section className="relative overflow-hidden bg-gradient-to-b from-[#0A8BFF] via-[#0070E0] to-[#0B4FBE] px-5 pb-14 pt-12 text-white sm:px-8 lg:pb-16 lg:pt-16">
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#00C2FF]/25 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto w-full max-w-[1180px]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9BD3FF]">
              PHL stories
            </p>
            <h1 className="mt-3 max-w-[640px] text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] sm:text-[44px]">
              Real borrowers, real reasons to borrow
            </h1>
            <p className="mt-4 max-w-[540px] text-[13.5px] leading-[1.7] text-white/70">
              Long-form stories from borrowers across the Philippines. What they needed, how PHLEND
              helped, and what happened next.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-2 text-[11.5px] font-semibold ring-1 ring-inset ring-white/20">
                <Star className="h-3.5 w-3.5 fill-[#FFC46B] text-[#FFC46B]" aria-hidden="true" />
                {RATING.average} average · {RATING.count.toLocaleString("en-US")} ratings
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-2 text-[11.5px] font-semibold ring-1 ring-inset ring-white/20">
                <BadgeCheck className="h-3.5 w-3.5 text-[#9BE3C9]" aria-hidden="true" />
                {STORIES.length} published stories
              </span>
              <Link
                to="/register"
                search={returnToSearch(returnTo)}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-[12px] font-semibold text-[#04204A]"
              >
                Start your story <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[#F7FAFD]">
          <div className="mx-auto w-full max-w-[1180px] px-5 py-12 sm:px-8 lg:py-14">
            {active === "All" ? (
              <Link
                to="/stories/$storyId"
                params={{ storyId: featured.id }}
                className="group grid overflow-hidden rounded-3xl border border-[#E4EAF2] bg-white shadow-[0_1px_2px_rgba(9,30,66,0.04)] transition-shadow hover:shadow-[0_24px_60px_-32px_rgba(9,30,66,0.35)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)]"
              >
                <div
                  className={`relative flex min-h-[240px] flex-col justify-between bg-gradient-to-br ${featured.accent} p-6 lg:min-h-[320px]`}
                >
                  <div
                    className="pointer-events-none absolute -right-10 -top-12 h-44 w-44 rounded-full bg-white/15 blur-3xl"
                    aria-hidden="true"
                  />
                  <div className="relative flex items-start justify-between gap-3">
                    <span className="rounded-full bg-white/15 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-white ring-1 ring-inset ring-white/25">
                      Featured story
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium text-white/75">
                      <Clock3 className="h-3 w-3" aria-hidden="true" />
                      {featured.readMinutes} min read
                    </span>
                  </div>
                  <span
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-display text-[110px] font-bold leading-none tracking-[-0.06em] text-white/10"
                    aria-hidden="true"
                  >
                    {featured.initials}
                  </span>
                  <div className="relative flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 font-display text-[12px] font-bold text-white ring-1 ring-inset ring-white/30">
                      {featured.initials}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[12.5px] font-semibold text-white">
                        {featured.name}
                      </span>
                      <span className="block truncate text-[10px] text-white/70">
                        {featured.role} · {featured.city}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-center p-6 lg:p-8">
                  <p className="eyebrow text-[#007DFE]">{featured.category}</p>
                  <h2 className="mt-2.5 font-heading text-[24px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#0B1B33] transition-colors group-hover:text-[#0068D8] sm:text-[28px]">
                    {featured.title}
                  </h2>
                  <p className="mt-3 text-[13px] leading-[1.7] text-[#5B6B80]">{featured.excerpt}</p>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="flex items-center gap-0.5" aria-label={`${featured.rating} out of 5 stars`}>
                      {[0, 1, 2, 3, 4].map((index) => (
                        <Star
                          key={index}
                          className={`h-3 w-3 ${
                            index < featured.rating
                              ? "fill-[#F5B93A] text-[#F5B93A]"
                              : "fill-transparent text-[#D5DEEA]"
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#007DFE] px-4 py-2.5 text-[12px] font-semibold text-white">
                      Read the story <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ) : null}

            <div className="mt-9 flex flex-wrap items-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActive(category)}
                  className={`rounded-full border px-3.5 py-1.5 text-[11.5px] font-semibold transition-colors ${
                    active === category
                      ? "border-[#007DFE] bg-[#007DFE] text-white"
                      : "border-[#E4EAF2] bg-white text-[#5B6B80] hover:border-[#B9D4F2] hover:text-[#0068D8]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto w-full max-w-[1180px] px-5 py-14 text-center sm:px-8">
            <h2 className="text-[24px] font-semibold tracking-[-0.03em] text-[#0B1B33] sm:text-[30px]">
              Your story could be next
            </h2>
            <p className="mx-auto mt-3 max-w-[480px] text-[13px] leading-[1.7] text-[#5B6B80]">
              Check your indicative limit in under a minute. No payslip, no collateral, no branch visit.
            </p>
            <Link
              to="/register"
              search={returnToSearch(returnTo)}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#007DFE] px-5 py-3 text-[13px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(0,125,254,0.9)] transition-colors hover:bg-[#0068D8]"
            >
              Apply now <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}