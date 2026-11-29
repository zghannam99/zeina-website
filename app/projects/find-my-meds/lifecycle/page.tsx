import type { Metadata } from "next";
import Link from "next/link";

import { DriftingShapes } from "@/components/ui/drifting-shapes";
import { FillText } from "@/components/ui/motion-fill-text";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { Timeline, type TimelineEntry } from "@/components/ui/timeline";
import { NextPageReveal } from "@/components/ui/next-page-reveal";

export const metadata: Metadata = {
  title: "Find My Meds: the full product lifecycle — Zeina Ghannam",
  description:
    "A household medication inventory app that stops you from buying what you already own. Built on Glide, measured, then rebuilt on Lovable.",
};

const P = "text-base leading-[1.75] text-[#2b2622] md:text-lg";
const LEDE = "text-lg leading-[1.7] text-[#2b2622] md:text-xl";
const NOTE = "text-sm leading-[1.6] text-[#8a8179]";
const EYEBROW =
  "text-[11px] font-medium uppercase tracking-[0.18em] text-[#8a8179]";
const PULL =
  "font-serif text-[1.5rem] leading-[1.35] text-[#b60d06] md:text-[1.9rem]";

/** The logo animation — a square video, so it is not framed as a phone. */
function LogoDemo() {
  return (
    <figure className="flex flex-col items-start gap-3">
      <video
        src="/find-my-meds/find-my-meds-logo-animation.mp4"
        width={1080}
        height={1080}
        aria-label="Find My Meds logo animation"
        className="w-full max-w-[380px] rounded-2xl"
        autoPlay
        loop
        muted
        playsInline
      />
      <figcaption>
        <span className="text-[11px] font-medium tracking-[0.18em] text-[#b60d06] uppercase">
          The app
        </span>
      </figcaption>
    </figure>
  );
}

/** The stage label above each timeline section. */
function Stage({ n, label }: { n: string; label: string }) {
  return (
    <p className={EYEBROW}>
      <span className="text-[#b60d06]">{n}</span> &middot; {label}
    </p>
  );
}

/** One row of a two-column feature table. */
function Feature({ name, does, why }: { name: string; does: string; why?: string }) {
  return (
    <div className="grid gap-2 border-b border-[#e7ded2] py-5 md:grid-cols-[1fr_1.2fr] md:gap-8">
      <p className="font-medium text-[#2b2622]">{name}</p>
      <div className="flex flex-col gap-1.5">
        <p className="text-[15px] leading-[1.6] text-[#2b2622]">{does}</p>
        {why ? <p className="text-[14px] leading-[1.6] text-[#8a8179]">{why}</p> : null}
      </div>
    </div>
  );
}

/** A cut feature, or a tradeoff, with the reason for it. */
function Cut({ title, body }: { title: string; body: string }) {
  return (
    <div className="border-l-2 border-[#e0d6c8] pl-5">
      <p className="mb-2 font-medium text-[#2b2622]">{title}</p>
      <p className="text-[15px] leading-[1.7] text-[#2b2622]">{body}</p>
    </div>
  );
}

/** A numbered item in the running lists. */
function Numbered({
  numeral,
  children,
}: {
  numeral: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-baseline gap-5 border-t border-[#e7ded2] py-4 last:border-b">
      <span className="w-8 shrink-0 font-serif text-xl text-[#cdbfae]">{numeral}</span>
      <div className="flex flex-col gap-1.5">{children}</div>
    </div>
  );
}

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

/** A bulleted list with the site's red em-dash markers. */
function Dashes({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-baseline gap-3">
          <span aria-hidden="true" className="text-[#b60d06]">
            &mdash;
          </span>
          <span className={P}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** The v4 analytics events, in the order a visit tends to produce them. */
const V4_EVENTS = [
  "Screen Viewed",
  "Search",
  "Couldn't Find",
  "Dose Logged",
  "Medicine Added",
  "Barcode Scanned",
  "Prescription Scanned",
  "Shopping Item Added",
  "Shopping Item Ordered",
  "Sent To Pharmacy",
];

const DATA: TimelineEntry[] = [
  {
    title: "Overview",
    content: (
      <div className="flex max-w-[680px] flex-col gap-8">
        <p className={LEDE}>
          A household medication inventory app that stops you from buying what you
          already own.
        </p>

        <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {[
            {
              label: "Problem",
              body: "My family kept re-buying medicine we already had at home.",
            },
            {
              label: "Role",
              body: "Product: problem definition, scoping, feature design, build, instrumentation.",
            },
            {
              label: "Versions",
              body: "Earlier versions built and measured on Glide. Version 4 rebuilt from scratch on Lovable.",
            },
            {
              label: "Result so far",
              body: "90.9% purchase avoidance in the Glide version's first three weeks. Tracking for v4 is now live.",
            },
          ].map(({ label, body }) => (
            <div key={label} className="flex flex-col gap-1.5 border-t border-[#e7ded2] pt-4">
              <p className={EYEBROW}>{label}</p>
              <p className="text-[15px] leading-[1.6] text-[#2b2622]">{body}</p>
            </div>
          ))}
        </div>

        <p className={NOTE}>
          The case study follows the product through one full loop: discover, define,
          build, measure, learn &mdash; and build again.
        </p>

        <LogoDemo />
      </div>
    ),
  },
  {
    title: "Discover",
    content: (
      <div className="flex max-w-[680px] flex-col gap-6">
        <Stage n="01" label="The problem" />
        <p className={LEDE}>My family kept buying medication we already had.</p>
        <p className={P}>
          The cabinet was full, but nobody knew what was in it, how much was left,
          whether it had expired, or where a specific box had ended up. Checking took
          longer than re-buying, so the default behaviour became: buy it{" "}
          <em className="not-italic font-medium">again</em>.
        </p>

        <div className="flex flex-col">
          <p className={`mb-3 ${EYEBROW}`}>That produced three costs</p>
          <Numbered numeral="i">
            <p className={P}>
              <span className="font-medium">Wasted spend</span> on duplicate purchases
            </p>
          </Numbered>
          <Numbered numeral="ii">
            <p className={P}>
              <span className="font-medium">Wasted stock</span> on medication that
              expired unnoticed at the back of the cabinet
            </p>
          </Numbered>
          <Numbered numeral="iii">
            <p className={P}>
              <span className="font-medium">Wasted appointments</span> &mdash;
              re-purchasing a medication after leaving the doctor with a prescription for
              something already sitting at home, or for a branded drug when an equivalent
              active ingredient was in the cabinet already
            </p>
          </Numbered>
        </div>

        <div className="flex flex-col gap-3 pt-2">
          <p className={EYEBROW}>What I found first</p>
          <p className={P}>
            Before starting, I found that we had many duplicates of the same medicines
            &mdash; and that many of them had expired but were still in the cupboard.
          </p>
        </div>

        <div className="flex flex-col gap-3 pt-2">
          <p className={EYEBROW}>Who it&rsquo;s for</p>
          <p className={P}>
            Households that manage medication for more than one person &mdash; where
            multiple people buy, multiple prescriptions are active, and no single person
            holds the full picture in their head.
          </p>
        </div>
      </div>
    ),
  },
  {
    title: "Define",
    content: (
      <div className="flex max-w-[680px] flex-col gap-8">
        <Stage n="02" label="What success means" />
        <p className={PULL}>
          The cabinet had no searchable state. Any solution had to make{" "}
          <em className="italic">checking</em> faster than{" "}
          <em className="italic">re-ordering</em>, or people would keep re-ordering.
        </p>

        <div className="flex flex-col">
          <p className={`mb-3 ${EYEBROW}`}>Four purchases the product has to prevent</p>
          <Numbered numeral="1">
            <p className={P}>Buying a medicine we already own</p>
          </Numbered>
          <Numbered numeral="2">
            <p className={P}>Buying when the same active ingredient is already at home</p>
          </Numbered>
          <Numbered numeral="3">
            <p className={P}>
              Buying when something for the same symptom is already at home
            </p>
          </Numbered>
          <Numbered numeral="4">
            <p className={P}>
              Buying straight after a doctor&rsquo;s prescription, before checking the
              cabinet
            </p>
          </Numbered>
        </div>

        <div className="flex flex-col gap-4">
          <p className={EYEBROW}>North Star metric — avoided purchases</p>
          <p className={P}>
            <span className="font-medium">
              The count of times someone was about to buy a medication, checked the app,
              found something at home, and recorded that they didn&rsquo;t buy.
            </span>
          </p>
          <p className={P}>
            I chose this because it&rsquo;s the only metric that contains all four
            elements of the product&rsquo;s value: purchase intent, a check, a match, and
            an averted purchase.
          </p>
        </div>
      </div>
    ),
  },
  {
    title: "On Glide",
    content: (
      <div className="flex max-w-[680px] flex-col gap-8">
        <Stage n="03" label="Where it started" />
        <p className={LEDE}>
          The first versions ran on Glide, with two screens: a searchable cabinet at home,
          and a prescriptions screen for checking what&rsquo;s at home while the doctor is
          still writing.
        </p>

        <div className="flex flex-col">
          <p className={`mb-1 ${EYEBROW}`}>What I cut, and why</p>
          <Feature name="Barcode scanning" does="Phone cameras didn't read pharmaceutical barcodes reliably." />
          <Feature name="Prescription reading" does="Sat behind a more expensive Glide tier." />
          <Feature name="Automatic cross-matching" does="Glide couldn't support the logic, so users searched by hand." />
        </div>

        <div className="flex flex-col gap-5">
          <p className={EYEBROW}>What it achieved — first 3 weeks</p>
          <div className="grid gap-6 sm:grid-cols-3">
            <Stat value="90.9%" label="Purchase avoidance rate" />
            <Stat value="74%" label="Avoided because already owned" />
            <Stat value="26%" label="Avoided by finding a replacement" />
          </div>
          <p className={NOTE}>
            Measured in Mixpanel through two decision buttons, because Glide only tracks
            taps. The North Star undercounted, and weighted every medicine the same.
          </p>
        </div>
      </div>
    ),
  },
  {
    title: "Learn",
    content: (
      <div className="flex max-w-[680px] flex-col gap-8">
        <Stage n="04" label="Why I rebuilt it" />
        <p className={LEDE}>
          The Glide version worked, but the numbers and the cuts pointed at the same
          ceiling: the platform, not the people using it.
        </p>
        <div className="flex flex-col">
          <Numbered numeral="i">
            <p className={P}>
              <span className="font-medium">Manual entry was the biggest risk</span>
              &nbsp;&mdash; a stale cabinet gives confidently wrong answers.
            </p>
          </Numbered>
          <Numbered numeral="ii">
            <p className={P}>
              <span className="font-medium">All three cuts were platform limits</span>,
              not things the household didn&rsquo;t need.
            </p>
          </Numbered>
          <Numbered numeral="iii">
            <p className={P}>
              <span className="font-medium">The metric couldn&rsquo;t weigh savings</span>
              &nbsp;&mdash; there were no prices in the app.
            </p>
          </Numbered>
          <Numbered numeral="iv">
            <p className={P}>
              <span className="font-medium">
                &ldquo;Couldn&rsquo;t find it&rdquo; went nowhere
              </span>
              &nbsp;&mdash; no path from a failed search to the pharmacy.
            </p>
          </Numbered>
        </div>
        <p className={PULL}>
          So I rebuilt it from scratch on Lovable &mdash; with one goal above the rest:
          less manual entry than before.
        </p>
      </div>
    ),
  },
  {
    title: "Build v4",
    content: (
      <div className="flex max-w-[680px] flex-col gap-12">
        <div className="flex flex-col gap-6">
          <Stage n="05" label="Version 4, rebuilt on Lovable" />
          <p className={LEDE}>
            Four screens: find what&rsquo;s at home, add a box in seconds, check a
            prescription against the cabinet, and re-order from a shared list.
          </p>
        </div>

        {/* Stacked, one playing at a time: PhoneFrame plays only while in view. */}
        <div className="flex flex-col items-start gap-10">
          <PhoneFrame src="/find-my-meds/v4-find.mp4" caption="Searching the cabinet" />
          <PhoneFrame src="/find-my-meds/v4-scan.mp4" caption="Adding a box by barcode" />
          <div className="flex flex-col gap-4">
            <PhoneFrame
              src="/find-my-meds/v4-prescriptions.mp4"
              caption="Checking a prescription against the cabinet"
            />
            <p className={`max-w-[520px] ${NOTE}`}>
              <span className="font-medium text-[#2b2622]">
                Replacements are suggestions, not medical advice.
              </span>{" "}
              The screen is meant to be used in the doctor&rsquo;s office, before buying
              anything: it shows what&rsquo;s already at home so the user can ask the
              licensed doctor, there and then, whether it can be used instead. The app
              shows the same warning at the top of the results.
            </p>
          </div>
          <PhoneFrame
            src="/find-my-meds/v4-shopping-list.mp4"
            caption="Shared shopping list, sent to the pharmacy"
          />
        </div>

        <div className="flex flex-col gap-6">
          <p className={EYEBROW}>Every feature answers a Glide lesson</p>
          <div className="flex flex-col border-t border-[#e7ded2]">
            <Feature
              name="+ Add: scan, photograph, or type"
              does="Scan the barcode, take one photo of the box, or type with live suggestions. Matches come from our cabinet first, then a lookup-only catalogue of 27,617 Egyptian medicines, and pre-fill the form."
              why="Glide lesson: manual entry decays the cabinet."
            />
            <Feature
              name="Barcodes that earn trust"
              does="Barcodes pre-filled from open data stay 'unconfirmed' until a family member confirms them. A photo of the box is the fallback when a barcode won't read."
              why="Glide lesson: phone cameras and pharmaceutical barcodes aren't reliable on their own."
            />
            <Feature
              name="Prescription reading"
              does="Photograph a prescription — printed or handwritten, Arabic or English — and one call to the cheapest vision model reads it. Capped at 10 scans per person per day."
              why="Glide lesson: OCR was cut on cost."
            />
            <Feature
              name="Cabinet matching"
              does="Each medicine on the prescription comes back as: we have it, possible replacement (same active ingredient), similar use, expired or empty, or not in the cabinet. Replacements are only suggestions to raise with the doctor before buying. Matching runs in my own tested code; the cabinet list is never sent to the AI."
              why="Glide lesson: Glide couldn't support the logic."
            />
            <Feature
              name="Prices on every medicine"
              does="Price is required when a medicine is added, so savings can be counted per dose."
              why="Glide lesson: the North Star weighted every medicine equally."
            />
            <Feature
              name="Shared shopping list"
              does="One live list for the household. Expired, run-out and couldn't-find medicines are added automatically. 'Send to pharmacy' opens WhatsApp with the order written out and marks those items as ordered."
              why="Glide lesson: a failed search had nowhere to go."
            />
          </div>
          <p className={NOTE}>
            Also new: Arabic medicine names in search, similar medicines by active
            ingredient, a same-day paracetamol warning, and a small admin area for
            approving family accounts.
          </p>
        </div>

        <div className="flex flex-col gap-7">
          <p className={EYEBROW}>Tradeoffs this time</p>
          <Cut
            title="No WhatsApp API — a free link instead"
            body="The pharmacy order opens WhatsApp through a wa.me link rather than a paid API. The app can't confirm the message was actually sent, so it records 'opened WhatsApp', not 'sent'."
          />
          <Cut
            title="The catalogue is lookup-only"
            body="27,617 medicines are there to pre-fill forms, never to appear in search. Find only ever shows what is actually in the cabinet."
          />
          <Cut
            title="Health data stays out of analytics"
            body="No doctor names, illnesses or prescription contents are sent to Mixpanel. Prescription scans report counts only."
          />
        </div>
      </div>
    ),
  },
  {
    title: "Measure v4",
    content: (
      <div className="flex max-w-[680px] flex-col gap-10">
        <div className="flex flex-col gap-4">
          <Stage n="06" label="Launch and measurement" />
          <p className={P}>
            Owning the code removed Glide&rsquo;s tap-only limit. Ten events now cover the
            whole loop &mdash; search, find, add, prescription, re-order:
          </p>
          <ul className="flex flex-wrap gap-2">
            {V4_EVENTS.map((event) => (
              <li
                key={event}
                className="rounded-md border border-[#e7ded2] px-3 py-1.5 text-[13px] text-[#2b2622]"
              >
                {event}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <p className={EYEBROW}>Money saved, measured per dose</p>
          <p className={P}>
            <span className="font-medium">
              Box price &times; amount taken &divide; box size.
            </span>{" "}
            This answers the Glide version&rsquo;s second limitation. My first
            implementation counted the full box price on every dose; I caught it in review and fixed it before any numbers
            were reported.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <p className={EYEBROW}>Results</p>
          <p className={P}>
            Tracking for v4 has just gone live. Results, and a comparison with the Glide
            baseline, will be added here once there is enough data to compare.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <p className={EYEBROW}>What this data can and cannot prove</p>
          <p className={P}>
            <span className="font-medium">
              Not measurable from app data: actual purchases prevented.
            </span>{" "}
            Find My Meds never sees a pharmacy transaction, a receipt, or a card charge.
            Every prevention is self-reported, and money saved is estimated from list
            prices, not what we paid.
          </p>
          <p className={P}>
            <span className="font-medium">The closest approach</span> is to reconcile
            self-reported preventions monthly against our real pharmacy order history. If
            an avoided purchase doesn&rsquo;t reappear in orders over the following 30
            days, it moves from <em className="italic">self-reported</em> to{" "}
            <em className="italic">confirmed</em>. The gap between those two numbers is the
            honest measure of how much to trust the headline.
          </p>
        </div>
      </div>
    ),
  },
  {
    title: "Next",
    content: (
      <div className="flex max-w-[680px] flex-col gap-8">
        <Stage n="07" label="In the pipeline" />
        <div className="flex flex-col gap-4">
          <p className="font-medium text-[#2b2622]">Guardrail metrics</p>
          <p className={P}>
            The gap I most want to close. If the app says a medication is home and it
            isn&rsquo;t, or it&rsquo;s expired, that still registers as a success. The fix
            is a response on every match &mdash;{" "}
            <em className="italic">couldn&rsquo;t find it / it was expired</em> &mdash;
            giving two metrics:
          </p>
          <Dashes
            items={[
              <>
                <span className="font-medium">False positive rate</span> &mdash; how often
                a match fails on contact with the actual cabinet
              </>,
              <>
                <span className="font-medium">Expired-match incidents</span> &mdash; the
                app presenting an expired medication as valid stock. For a medication app
                this is the closest thing to a safety issue.
              </>,
            ]}
          />
        </div>
      </div>
    ),
  },
];

export default function FindMyMedsLifecyclePage() {
  return (
    <main className="relative flex-1 overflow-hidden">
      <DriftingShapes />

      <div className="relative z-10">
        <div className="mx-auto max-w-[1100px] px-6 pt-20 md:px-14 md:pt-28">
          <Link
            href="/projects/find-my-meds"
            className="mb-14 inline-flex items-center gap-2 text-sm text-[#8a8179] transition-colors hover:text-[#b60d06]"
          >
            <span aria-hidden="true">&larr;</span> Find My Meds summary
          </Link>

          <h1 className="mb-8">
            <FillText
              text="Find My Meds"
              className="font-serif text-[2.8rem] leading-[0.98] tracking-[-0.02em] md:text-[6rem]"
              trackClassName="text-[#e3d9cc]"
              fillClassName="text-[#2b2622]"
            />
          </h1>
          <p className="font-serif text-[1.5rem] leading-tight text-[#b60d06] md:text-[2rem]">
            The full product lifecycle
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
          <div className="border-t border-[#e7ded2] pt-10">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-lg text-[#2b2622] transition-colors hover:text-[#b60d06]"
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
