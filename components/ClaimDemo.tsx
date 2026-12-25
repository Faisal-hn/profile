"use client";

import { useState } from "react";
import { Row } from "./Row";

const messages = {
  waiting: "Waiting for your decision",
  paid: "Signed off. The claim is paid.",
  back: "Sent back. The agent will decide again.",
};

const button = "h-[46px] rounded-[9px] px-[18px] text-base transition-opacity hover:opacity-85";
const outline = `${button} border border-strong font-medium text-foreground`;

/** Small demo of a human sign-off: the agent pauses above its payout limit. */
export function ClaimDemo() {
  const [step, setStep] = useState<keyof typeof messages>("waiting");

  return (
    <div className="mx-auto w-full max-w-[560px] text-base">
      <p className="mb-2.5 text-[15px] text-muted">
        Try it: this claim is over the agent&apos;s limit
      </p>
      <Row label="Checked for hidden instructions" value="Clear" tone="text-good" />
      <Row label="Looked up the policy" value="Source kept" tone="text-good" />
      <Row label="Payout of $1,150" value="Over the $1,000 limit" tone="text-warn" />
      <div className="mt-3.5 flex min-h-[46px] flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
        <span aria-live="polite">{messages[step]}</span>
        {step === "waiting" ? (
          <span className="flex gap-2.5">
            <button type="button" className={outline} onClick={() => setStep("back")}>
              Send back
            </button>
            <button
              type="button"
              className={`${button} bg-accent font-semibold text-background`}
              onClick={() => setStep("paid")}
            >
              Sign off
            </button>
          </span>
        ) : (
          <button type="button" className={outline} onClick={() => setStep("waiting")}>
            Start again
          </button>
        )}
      </div>
    </div>
  );
}
