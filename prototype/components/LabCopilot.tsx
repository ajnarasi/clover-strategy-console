"use client";

import { useEffect, useRef, useState } from "react";
import { CopilotChat, type ChatMessage } from "@/components/CopilotChat";

const CANNED: { match: RegExp; answer: string }[] = [
  { match: /eu|debit|recover|uplift/i, answer: "Routing 3 EU debit BINs to a token-refresh + Apple Pay fallback with an SMS nudge. Projected +8.1% recovery this week — want me to apply it?" },
  { match: /decline|do_not_honor|retry|self.?heal/i, answer: "do_not_honor on a Chase card → retried with a network-token swap, then a wallet fallback. Approved on attempt 2. Self-healing is on by default." },
  { match: /anomaly|spike|sunday|narrat/i, answer: "Sunday 6–9pm: +34% volume, all card-not-present, mostly reorders. No anomaly flagged — that's your taco rush. I’ll keep watching." },
  { match: /recipe|a\/b|premium|checkout/i, answer: "Loaded the “two-column + Apple Pay + 14-day trial” recipe. Want me to A/B it against single-column by device?" },
  { match: /dispute|chargeback/i, answer: "2 chargebacks this week — evidence gathered, representments drafted and submitted. Win probability 0.78. No dashboard needed." },
];

const QUICK = ["Recover 8% EU debit", "Self-heal a decline", "Narrate the Sunday spike", "Premium checkout recipe"];

export function LabCopilot() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "intro", from: "copilot", node: <span>clover copilot ready. ask for routing tweaks, decline uplift plays, or anomaly storytelling.</span> },
  ]);
  const [typing, setTyping] = useState(false);
  const idRef = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const onSend = (text: string) => {
    if (timer.current) clearTimeout(timer.current);
    const myId = `u${idRef.current++}`;
    setMessages((m) => [...m, { id: myId, from: "user", node: <span>{text}</span> }]);
    setTyping(true);
    const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ans = CANNED.find((c) => c.match.test(text))?.answer ?? "On it — I’ll wire that on Clover Gateway + Clover Payment and report back. (Demo copilot: try a suggested prompt.)";
    timer.current = setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { id: `a${idRef.current++}`, from: "copilot", node: <span>{ans}</span> }]);
    }, reduce ? 120 : 800);
  };

  return (
    <CopilotChat
      title="Clover Payments Copilot"
      subtitle="chat · self-heal · anomaly"
      messages={messages}
      typing={typing}
      busy={typing}
      quickReplies={QUICK}
      onSend={onSend}
      inputPlaceholder="ask for routing tweaks, decline uplift, anomaly storytelling…"
      height={300}
    />
  );
}
