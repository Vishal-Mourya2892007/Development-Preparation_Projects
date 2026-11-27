import Image from "next/image";
import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Create your creator page",
    description:
      "Sign in, add your profile details, and connect your Razorpay account from your dashboard.",
  },
  {
    number: "02",
    title: "Share it with your people",
    description:
      "Your page gets its own link. Add it to your bio, portfolio, videos, or wherever your community finds you.",
  },
  {
    number: "03",
    title: "Get support and say thanks",
    description:
      "Fans choose an amount, leave a message, and pay securely through Razorpay checkout.",
  },
];

const values = [
  {
    image: "/man.gif",
    alt: "A creator sharing their work",
    title: "Made for people who create",
    description:
      "Whether you make videos, art, music, or useful things for the internet, your work deserves a simple way to be supported.",
  },
  {
    image: "/coin.gif",
    alt: "A gold coin representing fan support",
    title: "Small support adds up",
    description:
      "Give your community a straightforward way to contribute an amount that feels right to them.",
  },
  {
    image: "/group.gif",
    alt: "A community of supporters",
    title: "Keep your community close",
    description:
      "Supporters can attach a personal message to their payment, so every contribution comes with a note of encouragement.",
  },
];

const questions = [
  {
    question: "Who can create a page?",
    answer:
      "Anyone with an account can set up a creator profile from the dashboard. Add your details and configure your Razorpay credentials to receive payments.",
  },
  {
    question: "How do supporters contribute?",
    answer:
      "They open your public creator link, enter their name and a message, choose an amount, and complete payment through Razorpay checkout.",
  },
  {
    question: "Do supporters need an account?",
    answer:
      "No. A supporter can visit a creator page and make a payment without signing in to Get Me A Chai.",
  },
  {
    question: "Where do I manage my creator page?",
    answer:
      "Sign in and open your dashboard to update your name, username, profile and cover images, and Razorpay settings.",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden text-white">
      <section className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
        <div className="pointer-events-none absolute -left-40 top-8 size-80 rounded-full bg-purple-600/20 blur-3xl" />
        <div className="relative">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-purple-300/20 bg-purple-400/10 px-4 py-2 text-sm text-purple-100">
            <span aria-hidden="true">☕</span>
            A little support goes a long way
          </p>
          <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Your work matters.
            <span className="block bg-gradient-to-r from-purple-300 to-sky-300 bg-clip-text text-transparent">
              Let your fans show it.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Get Me A Chai gives creators a simple page to share with their
            community. Fans can send support, add a message, and help you keep
            doing what you love.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/login"
              className="rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 px-6 py-3 font-semibold shadow-lg shadow-purple-950/30 transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300"
            >
              Start your page
            </Link>
            <Link
              href="/"
              className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-slate-100 transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore the home page
            </Link>
          </div>
          <p className="mt-5 text-sm text-slate-400">
            No big setup. Just you, your work, and the people who believe in it.
          </p>
        </div>

        <div className="relative mx-auto flex min-h-72 w-full max-w-md items-center justify-center">
          <div className="absolute inset-8 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="relative flex aspect-square w-full items-center justify-center rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-800/90 to-slate-950/90 shadow-2xl shadow-blue-950/40">
            <div className="absolute inset-4 rounded-[1.6rem] border border-dashed border-white/10" />
            <div className="absolute left-7 top-8 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200 shadow-xl backdrop-blur">
              Made with care
              <span className="ml-2 text-amber-300" aria-hidden="true">
                ✦
              </span>
            </div>
            <Image
              src="/coin.gif"
              alt="A coin representing support from your community"
              width={180}
              height={180}
              unoptimized
              priority
              className="relative z-10 h-40 w-40 object-contain drop-shadow-[0_20px_35px_rgba(250,204,21,0.2)] sm:h-48 sm:w-48"
            />
            <div className="absolute bottom-8 right-7 rounded-2xl border border-purple-300/20 bg-purple-500/10 px-4 py-3 text-sm text-purple-100 shadow-xl backdrop-blur">
              One chai at a time
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-950/50">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-300">
              Why Get Me A Chai?
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Built around creators and their communities
            </h2>
            <p className="mt-4 leading-7 text-slate-400">
              A straightforward way to turn appreciation into meaningful
              support.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-6 transition hover:-translate-y-1 hover:border-purple-300/30"
              >
                <div className="mb-5 flex size-16 items-center justify-center rounded-2xl border border-white/10 bg-slate-900">
                  <Image
                    src={value.image}
                    alt={value.alt}
                    width={48}
                    height={48}
                    unoptimized
                    className="size-12 object-contain"
                  />
                </div>
                <h3 className="text-xl font-bold">{value.title}</h3>
                <p className="mt-3 leading-7 text-slate-400">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-300">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              From creator to chai, in three steps
            </h2>
            <p className="mt-4 leading-7 text-slate-400">
              Getting started is simple. Set up your page once, then share it
              whenever you want to invite support.
            </p>
            <Image
              src="/tea.gif"
              alt="A warm cup of chai"
              width={104}
              height={104}
              unoptimized
              className="mt-7 h-24 w-24 object-contain"
            />
          </div>
          <ol className="space-y-4">
            {steps.map((step) => (
              <li
                key={step.number}
                className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600/30 to-blue-500/30 font-bold text-purple-200">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 leading-7 text-slate-400">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-white/10 bg-gradient-to-r from-purple-950/50 via-slate-950/70 to-blue-950/50">
        <div className="mx-auto grid max-w-6xl gap-5 px-6 py-14 md:grid-cols-2">
          <div className="rounded-2xl border border-purple-300/15 bg-slate-950/40 p-7">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-purple-300">
              For creators
            </p>
            <h2 className="mt-3 text-2xl font-bold">
              Keep making the things you love.
            </h2>
            <p className="mt-3 leading-7 text-slate-300">
              Set up your profile, connect Razorpay, and share your personal
              page with the people who enjoy your work.
            </p>
          </div>
          <div className="rounded-2xl border border-sky-300/15 bg-slate-950/40 p-7">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-300">
              For supporters
            </p>
            <h2 className="mt-3 text-2xl font-bold">
              A simple way to say, “Keep going.”
            </h2>
            <p className="mt-3 leading-7 text-slate-300">
              Visit a creator&apos;s page, choose an amount, leave a kind
              message, and complete checkout through Razorpay.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 sm:py-20">
        <div className="mb-8 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-300">
            Good to know
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            A few quick answers
          </h2>
        </div>
        <div className="space-y-3">
          {questions.map((item) => (
            <details
              key={item.question}
              className="group rounded-xl border border-white/10 bg-white/[0.04] p-5 open:border-purple-300/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold marker:content-none">
                {item.question}
                <span
                  aria-hidden="true"
                  className="text-xl text-purple-300 transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-3xl leading-7 text-slate-400">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="px-6 pb-16 sm:pb-20">
        <div className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-gradient-to-r from-purple-700/30 via-slate-900 to-blue-700/30 px-6 py-12 text-center sm:px-12 sm:py-16">
          <Image
            src="/coin.gif"
            alt=""
            width={64}
            height={64}
            unoptimized
            aria-hidden="true"
            className="mx-auto mb-4 size-16 object-contain"
          />
          <h2 className="text-3xl font-black sm:text-4xl">
            Ready to get your chai page started?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
            Put your work out there, invite your community in, and let them
            support you in their own way.
          </p>
          <Link
            href="/login"
            className="mt-7 inline-flex rounded-xl bg-white px-6 py-3 font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-purple-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Get started
          </Link>
        </div>
      </section>
    </main>
  );
}
export const metadata = {
    title: "About - Get Me A Chai",
}