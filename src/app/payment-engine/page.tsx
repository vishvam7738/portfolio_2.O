import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import CardWrapper from "@/components/cards/card-wrapper";
import Hero from "@/components/Hero";
import CrashReplay from "@/components/payment-engine/crash-replay";

const title = "Payment Engine - Vishvam Agarwal";
const description = "A backend that never loses money or charges twice, even when a server is killed in the middle of a payment.";
const code = "https://github.com/vishvam7738/payment-engine";

export const metadata: Metadata = {
  metadataBase: new URL("https://vishvam-portfolio2.vercel.app"), // for the picture shown when this page is shared
  title,
  description,
  openGraph: { title, description, type: "website", images: ["/projects/payment-engine.jpg"] },
};

const steps = [
  { name: "Hold the money", text: "The API saves the payment and sets the customer's money aside, both or neither." },
  { name: "Ask the bank", text: "A worker sends the payment with a reference that never changes. The bank can take seconds, or be down." },
  { name: "Pay or return", text: "The bank said yes: the shop gets the money. It said no: the customer gets it back." },
  { name: "Tell the shop", text: "The shop gets a signed message, sent again for up to 3 days until it arrives." },
];

const problems = [
  {
    name: "The bank said yes, and nobody heard",
    text: "A timeout looks like a failure, but the bank may have moved the money already. Returning it to the customer would then be wrong. So a timeout means “not known yet”: the money stays on hold and the bank is asked again with the same reference until it gives a real answer.",
  },
  {
    name: "The same payment arrives 50 times at once",
    text: "Apps retry when the network is bad. Checking whether a payment exists before charging is not enough, because two copies can check at the same moment. The database accepts each payment's key only once, in the same transaction that holds the money. One copy gets in, and the other 49 get its result.",
  },
  {
    name: "The longer it ran, the slower it got",
    text: "A one-minute test looked fine. After two minutes, only half as many payments were finished per second. Every payment had its own workflow, and the workflow server slowed down as they added up. Now payments that arrive together share one, and each still runs its own steps. It handles three times as many, at a steady speed.",
  },
];

const comparisons = [
  { name: "Time to accept a payment", unit: "ms", before: 1478, after: 1.7 },
  { name: "Time until it is finished", unit: "s", before: 64.8, after: 0.6 },
];

const Heading = ({ children }: { children: ReactNode }) => (
  <h2 className="text-2xl font-medium leading-8 text-white">{children}</h2>
);

const Card = ({ children }: { children: ReactNode }) => (
  <CardWrapper>
    <div className="h-full p-5 text-black dark:text-white sm:p-7">{children}</div>
  </CardWrapper>
);

const CodeLink = () => (
  <a
    href={code}
    target="_blank"
    rel="noreferrer noopener"
    className="inline-flex min-h-11 items-center rounded-full bg-white px-6 text-base font-medium text-black transition-colors hover:bg-zinc-200 focus-visible:ring-2 focus-visible:ring-blue-500"
  >
    View the code
  </a>
);

export default function PaymentEnginePage() {
  return (
    <div className="overflow-x-clip">
      <Hero />
      <main className="relative mx-auto max-w-[1200px] px-4 pb-20">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-base text-zinc-300 transition-colors hover:text-white focus-visible:underline"
        >
          ← Vishvam Agarwal
        </Link>

        <header className="mt-6 flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-4xl font-medium leading-tight text-white sm:text-5xl">Payment engine</h1>
            <p className="mt-3 max-w-2xl text-lg leading-7 text-zinc-300">
              It never loses money or charges twice, even when a server is killed in the middle of a payment. Built with Go,
              PostgreSQL and Temporal.
            </p>
          </div>
          <CodeLink />
        </header>

        <section className="mt-8">
          <CrashReplay />
          <p className="mt-3 text-sm leading-5 text-zinc-400">
            A recording of a real run on 29 December 2026, played back at its real speed. The bank is a fake one that is slow
            and drops answers on purpose. Run it yourself with <code>make demo-crash</code>.
          </p>
        </section>

        <section className="mt-16">
          <Heading>How a payment works</Heading>
          <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ name, text }, i) => (
              <li key={name}>
                <Card>
                  <div className="text-lg font-medium leading-6">
                    {i + 1}. {name}
                  </div>
                  <p className="mt-2 text-[15px] leading-6 opacity-80">{text}</p>
                </Card>
              </li>
            ))}
          </ol>
          <p className="mt-4 max-w-3xl text-base leading-6 text-zinc-300">
            Temporal remembers which payments are not finished, so another worker can take over. Once a day, every payment is
            also compared with the bank&apos;s own statement, in case a mistake got through anyway.
          </p>
        </section>

        <section className="mt-16">
          <Heading>Three problems that were hard</Heading>
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {problems.map(({ name, text }) => (
              <Card key={name}>
                <h3 className="text-lg font-medium leading-6">{name}</h3>
                <p className="mt-2 text-[15px] leading-6 opacity-80">{text}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <Heading>300 payments a second, all correct</Heading>
          <p className="mt-2 max-w-3xl text-base leading-6 text-zinc-300">
            Measured for two minutes on one laptop, with a bank that fails 3 in 10 calls. 99% were accepted within 25 ms,
            and all 39,001 payments matched the bank&apos;s records afterwards.
          </p>
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {comparisons.map(({ name, unit, before, after }) => (
              <Card key={name}>
                <h3 className="text-lg font-medium leading-6">{name}</h3>
                <dl className="mt-4 space-y-4">
                  {[
                    { label: "First version", value: before, bar: "bg-zinc-500" },
                    { label: "Now", value: after, bar: "bg-emerald-600 dark:bg-emerald-400" },
                  ].map(({ label, value, bar }) => (
                    <div key={label}>
                      <div className="flex justify-between text-[15px] leading-6">
                        <dt>{label}</dt>
                        <dd className="font-medium tabular-nums">
                          {value.toLocaleString("en-IN")} {unit}
                        </dd>
                      </div>
                      <div className="mt-1 h-2.5 rounded-full bg-black/10 dark:bg-white/10" aria-hidden="true">
                        <div className={`h-full min-w-1 rounded-full ${bar}`} style={{ width: `${(value / before) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </dl>
              </Card>
            ))}
          </div>
          <p className="mt-3 text-sm leading-5 text-zinc-400">
            Half of the payments were faster than this. To be fair to the first version, both got only 100 payments a
            second here, which was already more than it could handle.
          </p>
          <Image
            src="/projects/payment-engine-dashboard.jpg"
            alt="The dashboard during the load test: no mismatches, no API errors, and a steady 300 results a second"
            width={2040}
            height={1275}
            sizes="(max-width: 1200px) 100vw, 1168px"
            className="mt-6 h-auto w-full rounded-3xl border border-white/10"
          />
        </section>

        <section className="mt-16 flex flex-col items-start gap-5">
          <Heading>Run it on your own machine</Heading>
          <p className="max-w-3xl text-base leading-6 text-zinc-300">
            It needs only Docker. The README explains every decision, and every push runs the tests that kill the worker.
          </p>
          <pre className="w-full max-w-2xl overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0f16] p-5 text-sm leading-6 text-zinc-200">
            {`git clone ${code}\ncd payment-engine\nmake start`}
          </pre>
          <CodeLink />
        </section>
      </main>
    </div>
  );
}
