"use client";

import { useEffect, useRef, useState } from "react";
import recording from "./recording.json";

// Saved by running RECORD=recording.json make demo-crash in the payment-engine
// repository. Times are in milliseconds since the first payment.
const { killedMs, restartedMs, payments } = recording;
const doneMs = Math.max(...payments.map((p) => p.finishedMs));
const takeOverMs = Math.min(...payments.map((p) => p.finishedMs).filter((ms) => ms > restartedMs));

const AMOUNT = 100; // rupees per payment
const TOTAL = 10_000; // what the customer had at the start

type State = "asking" | "unheard" | "paid" | "returned";

const states: Record<State, { short: string; long: string; tile: string; dot: string }> = {
  asking: {
    short: "Asking",
    long: "Asking the bank",
    tile: "border-white/10 bg-white/5 text-zinc-300",
    dot: "bg-zinc-400",
  },
  unheard: {
    short: "Unheard",
    long: "Bank decided, nobody heard",
    tile: "border-amber-300/50 bg-amber-400/15 text-amber-100",
    dot: "bg-amber-300",
  },
  paid: {
    short: "Paid",
    long: "Paid to the shop",
    tile: "border-emerald-400/50 bg-emerald-400/15 text-emerald-100",
    dot: "bg-emerald-400",
  },
  returned: {
    short: "Returned",
    long: "Bank said no, money returned",
    tile: "border-sky-400/50 bg-sky-400/15 text-sky-100",
    dot: "bg-sky-400",
  },
};

const stateAt = (p: (typeof payments)[number], ms: number): State => {
  if (ms >= p.finishedMs) return p.paid ? "paid" : "returned";
  return ms >= p.decidedMs ? "unheard" : "asking";
};

const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

const CrashReplay = () => {
  // null means that the visitor has not killed the server yet.
  const [ms, setMs] = useState<number | null>(null);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const play = () => {
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    const step = (now: number) => {
      const next = Math.min(killedMs + Math.max(0, now - start), doneMs);
      setMs(next);
      if (next < doneMs) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  const now = ms ?? killedMs;
  const current = payments.map((p) => ({ id: p.id, state: stateAt(p, now) }));
  const count = (state: State) => current.filter((p) => p.state === state).length;
  const done = ms === doneMs;
  const playing = ms !== null && !done;

  const paid = count("paid") * AMOUNT;
  const held = (count("asking") + count("unheard")) * AMOUNT;
  const customer = TOTAL - paid - held;
  const money = [
    { name: "Customer", amount: customer, color: "bg-sky-400" },
    { name: "On hold", amount: held, color: "bg-amber-300" },
    { name: "Shop", amount: paid, color: "bg-emerald-400" },
  ];

  let server = { text: "Server running", dot: "bg-emerald-400" };
  let story = `20 payments of ${rupees(AMOUNT)} were just sent. ${count("paid") + count("returned")} are done, and the server is asking the bank about the other ${held / AMOUNT}.`;
  if (done) {
    server = { text: "New server running", dot: "bg-emerald-400" };
    story = `Every payment ended the way the bank decided: ${count("paid")} paid, ${count("returned")} returned. Nothing was lost and nothing was charged twice.`;
  } else if (playing && now < restartedMs) {
    server = { text: "Server killed", dot: "bg-red-500" };
    story = "The server is gone. The bank does not know that, so it keeps deciding, and nobody hears its answers.";
  } else if (playing && now < takeOverMs) {
    server = { text: "New server starting", dot: "bg-amber-300" };
    story = "A new server starts. Once the old one has been silent for 5 seconds, its payments are handed over.";
  } else if (playing) {
    server = { text: "New server running", dot: "bg-emerald-400" };
    story = "The new server asks the bank again with the same references. The bank repeats its first answers and moves nothing twice.";
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-[#0b0f16] p-4 sm:p-8 text-zinc-100">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-base font-medium">
          <span className={`h-2.5 w-2.5 rounded-full ${server.dot}`} aria-hidden="true" />
          {server.text}
          {ms !== null && (
            <span className="ml-1 text-sm font-normal tabular-nums text-zinc-400">
              {((now - killedMs) / 1000).toFixed(1)} s after the kill
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={play}
          disabled={playing}
          className="min-h-11 rounded-full bg-red-600 px-6 text-base font-medium text-white transition-colors hover:bg-red-500 focus-visible:ring-2 focus-visible:ring-white disabled:cursor-default disabled:bg-zinc-700 disabled:text-zinc-300 motion-reduce:transition-none"
        >
          {playing ? "Playing the recording" : done ? "Kill it again" : "Kill the server"}
        </button>
      </div>

      <p className="mt-4 min-h-[4.5rem] text-base leading-6 text-zinc-200 sm:min-h-[3rem]" aria-live="polite">
        {story}
      </p>

      <ul className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-5 lg:grid-cols-10">
        {current.map(({ id, state }) => (
          <li
            key={id}
            className={`rounded-xl border px-1.5 py-2.5 sm:px-2 transition-colors duration-300 motion-reduce:transition-none ${states[state].tile}`}
          >
            <div className="text-xs opacity-70">No. {id}</div>
            <div className="mt-0.5 whitespace-nowrap text-xs font-medium sm:text-[13px]">{states[state].short}</div>
          </li>
        ))}
      </ul>

      <ul className="mt-4 grid gap-x-6 gap-y-1.5 text-sm text-zinc-300 sm:grid-cols-2 lg:grid-cols-4">
        {(Object.keys(states) as State[]).map((state) => (
          <li key={state} className="flex items-center gap-2">
            <span className={`h-2 w-2 shrink-0 rounded-full ${states[state].dot}`} aria-hidden="true" />
            {states[state].long}
            <span className="tabular-nums text-zinc-100">{count(state)}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 border-t border-white/10 pt-5">
        <div className="flex h-3 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
          {money.map(({ name, amount, color }) => (
            <div
              key={name}
              className={`${color} transition-[width] duration-300 motion-reduce:transition-none`}
              style={{ width: `${(amount / TOTAL) * 100}%` }}
            />
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5 text-sm text-zinc-300">
          {money.map(({ name, amount, color }) => (
            <span key={name} className="flex items-center gap-2">
              <span className={`h-2 w-2 rounded-full ${color}`} aria-hidden="true" />
              {name} <span className="tabular-nums text-zinc-100">{rupees(amount)}</span>
            </span>
          ))}
          <span className="font-medium text-zinc-100 sm:ml-auto">Always {rupees(TOTAL)} in total</span>
        </div>
      </div>
    </div>
  );
};

export default CrashReplay;
