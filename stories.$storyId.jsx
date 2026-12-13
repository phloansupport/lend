import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BadgeCheck, CalendarDays, Clock3, Star } from "lucide-react";
import LandingNav from "@/components/landing/LandingNav";
import LandingFooter from "@/components/landing/LandingFooter";
import ArticleProgress from "@/components/stories/ArticleProgress";
import ArticleBody from "@/components/stories/ArticleBody";
import ArticleAside from "@/components/stories/ArticleAside";
import RelatedStories from "@/components/stories/RelatedStories";
import ShareButton from "@/components/stories/ShareButton";
import { STORIES, formatStoryDate, getStory } from "@/lib/stories";
import { returnToSearch, safeReturnTo } from "@/lib/authReturnTo";

export const Route = createFileRoute("/stories/$storyId")({
  loader: ({ params }) => {
    const story = getStory(params.storyId);
    if (!story) throw notFound();
    return story;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.title} · PHLEND stories` : "Borrower story · PHLEND" },
      { name: "description", content: loaderData?.excerpt ?? "Borrower stories from PHLEND." },
    ],
  }),
  component: StoryArticle,
});

function StoryArticle() {
  const story = Route.useLoaderData();
  const returnTo = safeReturnTo();
  const related = STORIES.filter((item) => item.id !== story.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-white font-body text-[#0B1B33]">
      <LandingNav />
      <ArticleProgress />

      <main>
        <div className="mx-auto w-full max-w-[1180px] px-5 pt-8 sm:px-8">
          <Link
            to="/stories"
            className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#8494AA] transition-colors hover:text-[#007DFE]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All borrower stories
          </Link>
        </div>

        <header className="mx-auto w-full max-w-[760px] px-5 pt-6 sm:px-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#EAF4FF] px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#0068D8]">
              {story.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#8494AA]">
              <CalendarDays className="h-3 w-3" aria-hidden="true" />
              {formatStoryDate(story.date)}
            </span>
            <span className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#8494AA]">
              <Clock3 className="h-3 w-3" aria-hidden="true" />
              {story.readMinutes} min read
            </span>
          </div>

          <h1 className="mt-4 font-heading text-[31px] font-semibold leading-[1.1] tracking-[-0.035em] text-[#04204A] sm:text-[42px]">
            {story.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-[#EDF1F7] py-3.5">
            <div className="flex items-center gap-3">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${story.accent} font-display text-[12px] font-bold text-white`}
              >
                {story.initials}
              </span>
              <div>
                <p className="text-[12.5px] font-semibold text-[#0B1B33]">{story.name}</p>
                <p className="text-[10.5px] text-[#8494AA]">
                  {story.role} · {story.city}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-0.5 sm:flex" aria-label={`${story.rating} out of 5 stars`}>
                {[0, 1, 2, 3, 4].map((index) => (
                  <Star
                    key={index}
                    className={`h-3 w-3 ${
                      index < story.rating
                        ? "fill-[#F5B93A] text-[#F5B93A]"
                        : "fill-transparent text-[#D5DEEA]"
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </span>
              <ShareButton title={story.title} />
            </div>
          </div>
        </header>

        <div className="mx-auto w-full max-w-[1180px] px-5 pt-7 sm:px-8">
          <div
            className={`relative flex h-[190px] items-end overflow-hidden rounded-3xl bg-gradient-to-br ${story.accent} p-6 sm:h-[260px] sm:p-8`}
          >
            <span
              className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/15 blur-3xl"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 font-display text-[140px] font-bold leading-none tracking-[-0.06em] text-white/10 sm:text-[190px]"
              aria-hidden="true"
            >
              {story.initials}
            </span>
            <div className="relative">
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/60">
                PHL borrower story
              </p>
              <p className="mt-1.5 font-heading text-[20px] font-semibold leading-tight tracking-[-0.02em] text-white sm:text-[24px]">
                {story.numbers[0]?.value} over {story.term} months
              </p>
              <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-[10px] font-semibold text-white ring-1 ring-inset ring-white/20">
                <BadgeCheck className="h-3 w-3 text-[#9BE3C9]" aria-hidden="true" />
                Verified borrower
              </span>
            </div>
          </div>
        </div>

        <div className="mx-auto grid w-full max-w-[1180px] gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-14">
          <ArticleBody story={story} />
          <ArticleAside story={story} />
        </div>

        <section className="bg-[#F7FAFD]">
          <div className="mx-auto w-full max-w-[1180px] px-5 py-12 text-center sm:px-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8494AA]">
              Your turn
            </p>
            <h2 className="mt-2.5 text-[24px] font-semibold tracking-[-0.03em] text-[#04204A] sm:text-[30px]">
              See what you qualify for
            </h2>
            <p className="mx-auto mt-2.5 max-w-[460px] text-[13px] leading-[1.7] text-[#5B6B80]">
              An indicative limit in under a minute, with no payslip and no branch visit.
            </p>
            <Link
              to="/register"
              search={returnToSearch(returnTo)}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#007DFE] px-5 py-3 text-[13px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(0,125,254,0.9)] transition-colors hover:bg-[#0068D8]"
            >
              Apply now <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <RelatedStories stories={related} />
      </main>

      <LandingFooter />
    </div>
  );
}