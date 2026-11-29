import type { Metadata } from "next";
import Link from "next/link";

import { DriftingShapes } from "@/components/ui/drifting-shapes";
import { FillText } from "@/components/ui/motion-fill-text";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { Timeline, type TimelineEntry } from "@/components/ui/timeline";
import { NextPageReveal } from "@/components/ui/next-page-reveal";

export const metadata: Metadata = {
  title: "Find My Meds — Zeina Ghannam",
  description:
    "A household medication inventory app that stops you from buying what you already own.",
};

const P = "text-base leading-[1.75] text-[#2b2622] md:text-lg";
const LEDE = "text-lg leading-[1.7] text-[#2b2622] md:text-xl";
const NOTE = "text-sm leading-[1.6] text-[#8a8179]";
const EYEBROW =
  "text-[11px] font-medium uppercase tracking-[0.18em] text-[#8a8179]";

const LIFECYCLE_HREF = "/projects/find-my-meds/lifecycle";

/** A single headline figure. */
function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-1 border-t border-[#e7ded2] pt-4">
      <span className="font-serif text-[2.4rem] leading-none text-[#b60d06] md:text-[3rem]">
        {value}
      </span>
      <span className={NOTE}>{label}</span>
    </div>
  );
}

/** The inline "here" link to the full case study. */
function LifecycleLink({ children }: { children: React.ReactNode }) {
  return (
    <Link
      href={LIFECYCLE_HREF}
      className="text-[#b60d06] underline decoration-1 underline-offset-4 transition-colors hover:text-[#8a0a04]"
    >
      {children}
    </Link>
  );
}

const DATA: TimelineEntry[] = [
  {
    title: "The problem",
    content: (
      <div className="flex max-w-[680px] flex-col gap-6">
        <p className={LEDE}>My family kept buying medication we already had.</p>
        <p className={P}>
          Before starting, I found many duplicates of the same medicines in our cupboard
          &mdash; and many boxes that had expired but were still sitting there. Nobody
          knew what we had, how much was left, or where it was, so checking took longer
          than re-buying.
        </p>
      </div>
    ),
  },
  {
    title: "The solution",
    content: (
      <div className="flex max-w-[680px] flex-col gap-10">
        <p className={LEDE}>
          A household medication inventory that makes checking faster than re-ordering
          &mdash; at home, at the doctor&rsquo;s, and at the pharmacy.
        </p>

        {/* Stacked, one playing at a time: PhoneFrame plays only while in view. */}
        <div className="flex flex-col items-start gap-10">
          <PhoneFrame
            src="/find-my-meds/v4-find.mp4"
            caption="Find what's already at home"
            sub="Search by name, Arabic name, active ingredient or symptom."
          />
          <PhoneFrame
            src="/find-my-meds/v4-scan.mp4"
            caption="Add a box by scanning it"
            sub="The barcode pre-fills the details, so the cabinet stays up to date."
          />
          <div className="flex flex-col gap-4">
            <PhoneFrame
              src="/find-my-meds/v4-prescriptions.mp4"
              caption="Check a prescription against the cabinet"
              sub="For use in the doctor's office, before buying anything."
            />
            <p className={`max-w-[520px] ${NOTE}`}>
              <span className="font-medium text-[#2b2622]">
                Replacements are suggestions, not medical advice.
              </span>{" "}
              They show what&rsquo;s already at home so the user can ask the licensed
              doctor, there and then, whether it can be used instead.
            </p>
          </div>
          <PhoneFrame
            src="/find-my-meds/v4-shopping-list.mp4"
            caption="Re-order from one shared list"
            sub="Expired and missing medicines are added automatically, then sent to the pharmacy on WhatsApp."
          />
        </div>
      </div>
    ),
  },
  {
    title: "The result",
    content: (
      <div className="flex max-w-[680px] flex-col gap-6">
        <p className={LEDE}>So far, it&rsquo;s working.</p>
        <p className={P}>
          In the first three weeks of tracking, the household logged avoided purchases
          across 10 different medicines, and bought only 1 new medicine it didn&rsquo;t
          already have or have a replacement for.
        </p>
        <div className="grid gap-6 sm:grid-cols-3">
          <Stat value="90.9%" label="Purchase avoidance rate" />
          <Stat value="74%" label="Avoided because already owned" />
          <Stat value="26%" label="Avoided by finding a replacement" />
        </div>
        <p className={NOTE}>
          Measured on the earlier Glide version. Tracking for the current version is now
          live.
        </p>
      </div>
    ),
  },
];

export default function FindMyMedsPage() {
  return (
    <main className="relative flex-1 overflow-hidden">
      <DriftingShapes />

      <div className="relative z-10">
        <div className="mx-auto max-w-[1100px] px-6 pt-20 md:px-14 md:pt-28">
          <Link
            href="/projects"
            className="mb-14 inline-flex items-center gap-2 text-sm text-[#8a8179] transition-colors hover:text-[#b60d06]"
          >
            <span aria-hidden="true">&larr;</span> Projects
          </Link>

          <h1 className="mb-8">
            <FillText
              text="Find My Meds"
              className="font-serif text-[2.8rem] leading-[0.98] tracking-[-0.02em] md:text-[6rem]"
              trackClassName="text-[#e3d9cc]"
              fillClassName="text-[#2b2622]"
            />
          </h1>

          <p className={`max-w-[680px] ${LEDE}`}>
            A household medication inventory app that stops you from buying what you
            already own.
          </p>
          <p className={`mt-3 ${NOTE}`}>
            Role: Product &mdash; problem definition, scoping, feature design, build,
            instrumentation. Short version below; the full product lifecycle is{" "}
            <LifecycleLink>here</LifecycleLink>.
          </p>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/find-my-meds/cover.jpg"
            alt="Find My Meds"
            className="mt-10 aspect-[2019/1160] w-full rounded-[20px] object-cover"
          />
        </div>

        <Timeline data={DATA} />

        <div className="mx-auto max-w-[1100px] px-6 pb-24 md:px-14">
          <div className="flex flex-col gap-4 border-t border-[#e7ded2] pt-10">
            <p className={EYEBROW}>Want the whole story?</p>
            <p className="max-w-[680px] font-serif text-[1.5rem] leading-[1.35] text-[#2b2622] md:text-[1.9rem]">
              Discovery, what I cut and why, how I measured it, and why I rebuilt it from
              scratch &mdash; see the full product lifecycle{" "}
              <LifecycleLink>here</LifecycleLink>.
            </p>
            <Link
              href="/projects"
              className="mt-8 inline-flex items-center gap-2 text-lg text-[#2b2622] transition-colors hover:text-[#b60d06]"
            >
              <span aria-hidden="true">&larr;</span> Back to projects
            </Link>
          </div>
        </div>
      </div>

      <NextPageReveal href="/projects/day-one" label="day one" />
    </main>
  );
}
