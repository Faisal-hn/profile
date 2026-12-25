import Image from "next/image";
import type { ReactNode } from "react";
import { ClaimDemo } from "./ClaimDemo";
import { Row } from "./Row";

const box = "rounded-[9px] border border-border bg-background";

function Tags({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className={`${box} px-3 py-[7px] text-[15px] text-foreground`}>
          {item}
        </span>
      ))}
    </div>
  );
}

function BeforeAfter({
  title,
  before,
  after,
  format,
}: {
  title: string;
  before: number;
  after: number;
  format: (value: number) => string;
}) {
  return (
    <div>
      <p className="mb-2 text-[15px] text-muted">{title}</p>
      {(
        [
          ["Before", before, "bg-bar"],
          ["After", after, "bg-accent"],
        ] as const
      ).map(([label, value, color]) => (
        <div key={label} className="my-[7px] flex items-center gap-3.5">
          <span className="w-[52px] shrink-0 text-[15px] text-muted">{label}</span>
          <div className="min-w-0 flex-1">
            <div
              className={`h-[38px] rounded-[7px] ${color}`}
              style={{ width: `${(value / before) * 100}%` }}
            />
          </div>
          <span className="w-11 shrink-0 text-[19px] font-semibold">
            {format(value)}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Drawings a project can pick with `visual:` in its frontmatter. */
const visuals: Record<string, ReactNode> = {
  mcp: (
    <>
      <div className="mb-3.5">
        <Tags items={["Claude", "ChatGPT", "Perplexity", "Cursor"]} />
      </div>
      <Row label="Assistant registers" value="OAuth client" />
      <Row label="User signs in" value="Tracxn account" />
      <Row label="Token issued" value="Access granted" tone="text-good" />
    </>
  ),
  vault: (
    <>
      <Row label="Search my notes" value="Allowed" tone="text-good" />
      <Row label="Read outside the vault" value="Blocked" tone="text-bad" />
      <Row label="Save an API key" value="Removed" tone="text-warn" />
    </>
  ),
  claim: <ClaimDemo />,
  accountable: (
    <Image
      src="/projects/accountable.png"
      alt="Accountable sales pipeline board with deals in columns by stage"
      width={1280}
      height={800}
      sizes="(min-width: 1024px) 560px, 100vw"
      className="aspect-[16/10] w-full rounded-lg object-cover object-top"
    />
  ),
  latency: (
    <BeforeAfter
      title="Payment API response time"
      before={15}
      after={2}
      format={(value) => `${value}s`}
    />
  ),
  login: (
    <>
      <Tags
        items={["Password", "Email code", "Passkey", "Google", "Microsoft", "Okta", "Entra ID"]}
      />
      <p className="mt-4 text-base text-good">All lead to one encrypted token</p>
    </>
  ),
  cluster: (
    <>
      <Row label="Node 1" value="Serving" tone="text-good" />
      <Row label="Node 2" value="Down" tone="text-bad" />
      <Row label="Node 3" value="Serving" tone="text-good" />
    </>
  ),
  reconcile: (
    <>
      <Row label="Stripe" value="Paid" />
      <Row label="Our record" value="Pending" tone="text-warn" />
      <Row label="After the check" value="Corrected" tone="text-good" />
    </>
  ),
  load: (
    <BeforeAfter
      title="Load after a deploy"
      before={80}
      after={3}
      format={(value) => `~${value}`}
    />
  ),
};

export function getVisual(name?: string): ReactNode {
  return name ? visuals[name] : undefined;
}

const steps = [
  ["Intent", "Agree the problem and what is out of scope"],
  ["Spec and plan", "Settle behaviour and edge cases before any code"],
  ["Build", "The agent works in small phases, with tests"],
  ["Review", "I check the changes and tests before merging"],
];

export function ProcessSteps() {
  return (
    <ol>
      {steps.map(([name, detail], i) => (
        <li key={name} className={`${box} my-1 flex gap-3.5 px-3.5 py-2.5 text-base`}>
          <span className="font-semibold text-accent">{i + 1}</span>
          <span>
            <span className="font-medium text-foreground">{name}</span>
            <br />
            <span className="text-[15px] text-muted">{detail}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

const tokens = ["The", "agent", "wrote", "the"];

function Tokens({ highlight = [] }: { highlight?: string[] }) {
  return (
    <div className="flex flex-wrap gap-2 text-base">
      {tokens.map((token) => (
        <span
          key={token}
          className={`rounded-[9px] bg-background px-3 py-[7px] ${
            highlight.includes(token)
              ? "outline outline-2 -outline-offset-2 outline-accent"
              : "outline outline-1 -outline-offset-1 outline-border"
          }`}
        >
          {token}
        </span>
      ))}
    </div>
  );
}

export function NextTokenDrawing() {
  const label = "mb-2 mt-[18px] text-[15px] text-muted first:mt-0";
  return (
    <div>
      <p className={label}>1. Text is split into tokens</p>
      <Tokens />
      <p className={label}>2. Attention weighs how much each one matters</p>
      <Tokens highlight={["agent", "wrote"]} />
      <p className={label}>3. The model scores each possible next token</p>
      {(
        [
          ["code", 82],
          ["test", 44],
          ["plan", 21],
        ] as const
      ).map(([token, score], i) => (
        <div key={token} className="my-1.5 flex items-center gap-3.5 text-base">
          <span className="w-14 shrink-0">{token}</span>
          <div className="flex-1">
            <div
              className={`h-[22px] rounded-[5px] ${i === 0 ? "bg-accent" : "bg-bar"}`}
              style={{ width: `${score}%` }}
            />
          </div>
        </div>
      ))}
      <p className="mt-4 text-[15px] text-faint">
        Simplified example, not real model scores
      </p>
    </div>
  );
}
