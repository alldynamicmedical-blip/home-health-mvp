// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100 text-slate-900">
      {/* Navbar */}
      <header className="border-b border-slate-200 bg-white/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-900 text-white text-sm font-semibold">
              AD
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight">
                All Dynamic Nursing
              </span>
              <span className="text-xs text-slate-500">
                Home Health Scribe Platform
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
            <a href="#features" className="hover:text-slate-900">Features</a>
            <a href="#workflow" className="hover:text-slate-900">Workflow</a>
            <a href="#who" className="hover:text-slate-900">Who it’s for</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/demo"
              className="rounded-full border border-slate-300 px-4 py-2 text-xs md:text-sm font-medium text-slate-700 hover:border-slate-400 hover:bg-slate-50"
            >
              Try MVP demo
            </Link>
            <a
              href="#contact"
              className="hidden rounded-full bg-slate-900 px-4 py-2 text-xs md:text-sm font-medium text-white shadow-sm hover:bg-slate-800 md:inline-block"
            >
              Talk to us
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 py-14 md:flex-row md:py-20">
        <div className="w-full md:w-1/2">
          <p className="mb-3 inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-medium text-slate-600 shadow-sm">
            Built by a RN for home health nurses
          </p>
          <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
            Stop drowning in charting.
            <span className="block text-slate-500">
              Capture your visit once. Get clean notes every time.
            </span>
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-slate-600 md:text-base">
            All Dynamic Nursing is a simple web app that lets home health nurses
            securely record their patient visit and turn it into structured
            notes in minutes.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/demo"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white shadow-md hover:bg-slate-800"
            >
              Try the MVP demo
            </Link>
            <a
              href="#workflow"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              See how it works
            </a>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            Designed for small agencies and independent home health nurses.
          </p>
        </div>

        {/* Preview Card (kept, but screenshot removed) */}
        <div className="w-full md:w-1/2">
          <div className="relative mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="text-[11px] font-medium text-slate-600">
                  Live visit recording
                </span>
              </div>
              <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] text-slate-500">
                HIPAA-aware workflow
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100 px-3 py-2">
                <span className="text-[11px] font-medium text-slate-700">
                  Home Health Scribe MVP
                </span>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] text-emerald-700">
                  Recording
                </span>
              </div>

              <div className="grid gap-0 border-b border-slate-200 bg-white sm:grid-cols-[1.2fr,1fr]">
                <div className="border-r border-slate-200 p-3">
                  <p className="mb-1 text-[11px] font-semibold text-slate-700">
                    Visit audio
                  </p>
                  <div className="mt-2 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                    <div className="h-7 w-7 rounded-full bg-slate-900/90" />
                    <div className="flex-1">
                      <div className="mb-1 h-1 rounded-full bg-slate-200" />
                      <div className="flex items-center justify-between text-[10px] text-slate-500">
                        <span>00:12</span>
                        <span>07:43</span>
                      </div>
                    </div>
                  </div>
                  <p className="mt-3 text-[11px] text-slate-500">
                    “How are you feeling since the hospital? Any new shortness
                    of breath or chest pain?”
                  </p>
                </div>

                <div className="p-3">
                  <p className="mb-1 text-[11px] font-semibold text-slate-700">
                    Structured note
                  </p>
                  <div className="space-y-2 text-[10px] leading-relaxed text-slate-600">
                    <p>
                      <span className="font-semibold text-slate-800">
                        HPI:
                      </span>{" "}
                      78 y/o male seen at home post-CHF exacerbation. Mild
                      fatigue, denies acute SOB.
                    </p>
                    <p>
                      <span className="font-semibold text-slate-800">
                        Assessment:
                      </span>{" "}
                      Lungs clear, trace edema, meds verified.
                    </p>
                    <p>
                      <span className="font-semibold text-slate-800">
                        Plan:
                      </span>{" "}
                      Reinforce diet, weights, med adherence, cardiology f/u.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between bg-slate-50 px-3 py-2">
                <span className="text-[10px] text-slate-500">
                  One visit ➜ ready-to-sign note
                </span>
                <Link
                  href="/demo"
                  className="text-[10px] font-medium text-slate-900 underline underline-offset-2"
                >
                  Open MVP demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-y border-slate-200 bg-white/80">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <h2 className="text-xl font-semibold text-slate-900 md:text-2xl">
            Built around the home health visit, not the office.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            A workflow designed by a working RN to reduce charting time without
            losing accuracy.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-900">
                One-tap visit capture
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Press record and focus on your patient. The app handles the rest.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-900">
                Structured note templates
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Convert natural conversation into clean, agency-ready notes.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-900">
                Agency-friendly exports
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Export into formats that easily plug into existing workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <h2 className="text-xl font-semibold text-slate-900 md:text-2xl">
          A simple three-step workflow.
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          The MVP proves the core workflow: record → structure → finalize.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase text-slate-500">
              Step 1
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              Start visit & record
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Select your patient, hit record, and complete your visit normally.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase text-slate-500">
              Step 2
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              Auto-structured notes
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Automatically organized into HPI, assessment, interventions, and education.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold uppercase text-slate-500">
              Step 3
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              Review & export
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Make edits, confirm details, export for your agency.
            </p>
          </div>
        </div>
      </section>

      {/* Who & Contact */}
      <section id="who" className="border-t border-slate-200 bg-slate-900 text-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
          <div className="grid gap-10 md:grid-cols-[1.3fr,1fr]">
            <div>
              <h2 className="text-xl font-semibold md:text-2xl">
                Designed for real-world home health.
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-300">
                Whether you run an agency or work independently, this tool helps
                reduce documentation stress.
              </p>

              <div className="mt-6 grid gap-4 text-sm text-slate-200 md:grid-cols-2">
                <div>
                  <p className="font-semibold">Agencies</p>
                  <p className="mt-1 text-slate-300">
                    Pilot with a small nurse group and measure charting time saved.
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Individual RNs</p>
                  <p className="mt-1 text-slate-300">
                    Use it during your visits and bring results to your leadership team.
                  </p>
                </div>
              </div>
            </div>

            <div id="contact" className="rounded-2xl bg-slate-950/40 p-5">
              <p className="text-sm font-semibold text-slate-50">
                Get early access or book a live demo.
              </p>
              <p className="mt-2 text-xs text-slate-300">
                I’m onboarding 1–2 agencies and a select group of nurses.
              </p>

              <div className="mt-4 space-y-2 text-xs text-slate-200">
                <p>Email: <span className="font-medium">support@alldynamicnursing.com</span></p>
                <p>Or fill out the interest form on the demo page.</p>
              </div>

              <Link
                href="/demo"
                className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-white px-4 py-2.5 text-sm font-medium text-slate-900 hover:bg-slate-100"
              >
                Go to MVP demo
              </Link>
            </div>
          </div>

          <p className="mt-10 text-center text-[11px] text-slate-500">
            © {new Date().getFullYear()} All Dynamic Nursing. All rights reserved.
          </p>
        </div>
      </section>
    </main>
  );
}










