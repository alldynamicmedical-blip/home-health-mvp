// app/page.tsx
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <Header />
      <Hero />
      <ProofBar />
      <Demo />
      <Outcomes />
      <HowItWorks />
      <Trust />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-neutral-900" aria-hidden="true" />
          <span className="text-sm font-semibold tracking-tight">AllDynamic Nursing</span>
        </Link>

        <nav className="flex items-center gap-2">
          <a
            href="#demo"
            className="rounded-xl px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
          >
            Demo
          </a>
          <a
            href="#how"
            className="rounded-xl px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
          >
            How it works
          </a>
          <a
            href="#faq"
            className="rounded-xl px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
          >
            FAQ
          </a>
          <a
            href="#access"
            className="ml-1 rounded-xl bg-neutral-900 px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
          >
            Get early access
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="border-b border-neutral-200">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 md:items-center md:py-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-700">
            RN-built • Home health first • Early access
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
            I help home health nurses finish documentation faster.
          </h1>

          <p className="mt-4 text-base leading-relaxed text-neutral-600">
            I’m building an RN-designed documentation assistant for visit notes, narratives, and OASIS workflows.
            My goal is simple: less after-hours charting, cleaner notes, and more time back.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#demo"
              className="rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              Watch the demo
            </a>
            <a
              href="/mvp"
              className="rounded-2xl border border-neutral-300 bg-white px-5 py-3 text-sm font-semibold text-neutral-900 hover:bg-neutral-50"
            >
              Try the MVP
            </a>
            <a
              href="#access"
              className="rounded-2xl px-2 py-3 text-sm font-semibold text-neutral-700 hover:text-neutral-900"
            >
              Get early access →
            </a>
          </div>

          <p className="mt-4 text-xs text-neutral-500">
            Early prototype. I’m collecting nurse feedback before I expand features.
          </p>
        </div>

        <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-4 shadow-sm">
          <div className="rounded-2xl border border-neutral-200 bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold">Documentation assistant preview</p>
                <p className="mt-1 text-xs text-neutral-500">
                </p>
              </div>
              <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-700">
                v0.x
              </span>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/mvp-screenshot.png"
                  alt="MVP screenshot"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              <div className="border-t border-neutral-200 bg-white p-4">
                <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                  <span className="font-mono text-xs">mvp-screenshot.png</span> inside{" "}
                  <span className="font-mono text-xs">/public</span>.
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <MiniStat label="Goal" value="Reduce charting time" />
              <MiniStat label="Built for" value="Home health nurses" />
              <MiniStat label="Stage" value="Early access" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProofBar() {
  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-4 md:grid-cols-3">
          <ProofCard
            title="Nurse workflow-first"
            body="I’m optimizing for what actually slows field clinicians down: narratives, med rec, and repeatable sections."
          />
          <ProofCard
            title="Fast to try"
            body="I’m keeping the experience lightweight so you can test it quickly without a complicated onboarding process."
          />
          <ProofCard
            title="Built with feedback"
            body="I’m iterating based on real nurse input, not theory. If something feels clunky, I change it."
          />
        </div>
      </div>
    </section>
  );
}

function Demo() {
  return (
    <section id="demo" className="border-b border-neutral-200">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">A quick demo speaks louder than a pitch.</h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-neutral-600">
              Put a short video at <span className="font-mono text-[11px]">/public/demo.mp4</span> and it will play here.
            </p>
          </div>
          <a
            href="/mvp"
            className="mt-2 inline-flex w-fit rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-800 md:mt-0"
          >
            Try the MVP
          </a>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 shadow-sm">
          <div className="border-b border-neutral-200 bg-white px-5 py-4">
            <p className="text-sm font-semibold">Product demo</p>
            <p className="mt-1 text-xs text-neutral-500">If you don’t have a video yet, this section still looks clean.</p>
          </div>

          <div className="p-4">
            <video
              className="w-full rounded-2xl border border-neutral-200 bg-black"
              controls
              playsInline
              preload="metadata"
            >
              <source src="/demo.mp4" type="video/mp4" />
            </video>
            <p className="mt-3 text-xs text-neutral-500">
              Tip: export a 15–30 second screen recording MP4 named <span className="font-mono text-[11px]">demo.mp4</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Outcomes() {
  const items = [
    {
      title: "Less after-hours charting",
      body: "I’m aiming to shorten the time from visit → completed note, so you’re not stuck finishing everything late at night.",
    },
    {
      title: "Cleaner narratives",
      body: "I’m focusing on structured, clinically-sound narrative drafting that still sounds like a nurse wrote it.",
    },
    {
      title: "More consistency",
      body: "I’m building repeatable sections so your documentation stays consistent across visits without feeling copy-pasted.",
    },
    {
      title: "Designed for home health reality",
      body: "I’m thinking about field workflows, interruptions, and time pressure—not an idealized clinic environment.",
    },
  ];

  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-semibold tracking-tight">What I’m building toward</h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-neutral-600">
          I’m not trying to be everything for everyone. I’m obsessed with the few moments that waste the most time in home health documentation.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {items.map((x) => (
            <div key={x.title} className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 shadow-sm">
              <p className="text-sm font-semibold">{x.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{x.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { k: "01", title: "Start a note fast", body: "Begin with a simple structure that matches how nurses actually document visits." },
    { k: "02", title: "Draft narratives with guidance", body: "Generate or refine narratives so you spend less time staring at a blank box." },
    { k: "03", title: "Review and finish", body: "You stay in control. I’m building support tools, not replacing clinical judgment." },
  ];

  return (
    <section id="how" className="border-b border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-semibold tracking-tight">How it works</h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-neutral-600">
          I’m designing this to feel simple. No giant learning curve. No enterprise complexity to get value.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.k} className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold text-neutral-500">{s.k}</p>
              <p className="mt-2 text-sm font-semibold">{s.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Trust() {
  const points = [
    { title: "RN-built, nurse-tested", body: "I’m building this from the inside, based on real home health documentation pain." },
    { title: "Clinician control stays first", body: "The nurse owns the note. The tool supports, but the nurse decides what’s true." },
    { title: "Early access transparency", body: "I’m honest that this is early. I’m prioritizing speed, clarity, and accuracy first." },
  ];

  return (
    <section className="border-b border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-semibold tracking-tight">Trust signals I actually mean</h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-neutral-600">
          Healthcare is sensitive. I’m building with caution and respect for clinical responsibility.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {points.map((p) => (
            <div key={p.title} className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 shadow-sm">
              <p className="text-sm font-semibold">{p.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    { q: "Is this replacing my clinical judgment?", a: "No. This is drafting and workflow support. You review and decide what’s accurate." },
    { q: "Is this for agencies or nurses?", a: "I’m starting with nurses first. I’m building what clinicians actually want to use." },
    { q: "What can I try right now?", a: "Click “Try the MVP” to see the current prototype. Your feedback is the point." },
    { q: "How do I give feedback?", a: "Use the early access form below and tell me what slows you down most." },
  ];

  return (
    <section id="faq" className="border-b border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl font-semibold tracking-tight">FAQ</h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-neutral-600">
          Straight answers so you can decide quickly if this is worth your time.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
              <summary className="cursor-pointer list-none text-sm font-semibold">
                {f.q}
                <span className="float-right text-neutral-400 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="access" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-3xl border border-neutral-200 bg-neutral-900 p-8 text-white shadow-sm md:p-10">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">I’m opening early access to a small nurse group.</h2>
              <p className="mt-3 text-base leading-relaxed text-neutral-200">
                If you’re a home health RN/LVN and you want to shape a tool that reduces charting time, I want your input.
              </p>
              <p className="mt-4 text-sm text-neutral-300">
                I’m keeping it limited so I can respond and iterate fast.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-5 text-neutral-900 md:p-6">
              <p className="text-sm font-semibold">Request access</p>
              <p className="mt-1 text-xs text-neutral-600">
                Replace the form action with your own (Formspree, Tally, Google Form, etc.).
              </p>

              <form className="mt-4 grid gap-3" action="https://formspree.io/f/your-form-id" method="POST">
                <input
                  name="name"
                  placeholder="Name"
                  className="w-full rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-neutral-900"
                />
                <input
                  name="email"
                  type="email"
                  placeholder="Email"
                  required
                  className="w-full rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-neutral-900"
                />
                <input
                  name="role"
                  placeholder="Role (RN/LVN) + Agency/Region (optional)"
                  className="w-full rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-neutral-900"
                />
                <textarea
                  name="pain_point"
                  placeholder="What part of documentation eats the most time for you?"
                  rows={4}
                  className="w-full rounded-2xl border border-neutral-300 px-4 py-3 text-sm outline-none focus:border-neutral-900"
                />
                <button
                  type="submit"
                  className="rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-800"
                >
                  Get early access
                </button>
              </form>

              <p className="mt-3 text-xs text-neutral-600">
                If you prefer, DM me on Facebook/LinkedIn and I’ll send the demo link.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p className="text-sm font-semibold">AllDynamic Nursing</p>
          <p className="text-xs text-neutral-500">© {new Date().getFullYear()} • Built on Next.js + Vercel</p>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-neutral-500">
          This site describes an early prototype intended to reduce documentation time. Clinicians remain responsible for
          the accuracy and completeness of documentation.
        </p>
      </div>
    </footer>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-3">
      <p className="text-[11px] font-semibold text-neutral-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-neutral-900">{value}</p>
    </div>
  );
}

function ProofCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 shadow-sm">
      <p className="text-sm font-semibold">{title}</p>
      <p className="mt-2 text-sm leading-relaxed text-neutral-600">{body}</p>
    </div>
  );
}












