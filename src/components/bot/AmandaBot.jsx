import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { Image } from "@/components/ui/image";
import { track } from "@/lib/analytics";
import { AMANDA } from "@/lib/amandaImages";
import { PRICES, openCheckout } from "@/lib/amandaConfig";
import { cn } from "@/lib/utils";

const GREETING =
  "Hi! I'm Amanda Bot. Ask me how Amanda coaches, what a session looks like, pricing, or how recruiting works in general.";

const SUGGESTIONS = [
  "What's Amanda's coaching style?",
  "Why does the first session take 30 minutes?",
  "How much does it cost?",
  "Who is Amanda a good fit for?",
];

const MAX_TURNS = 15;

function BookCta() {
  return (
    <button
      type="button"
      onClick={() => openCheckout("firstChat")}
      className="btn-bounce mt-2.5 flex w-full items-center justify-center rounded-full bg-tangerine px-3 py-2 font-heading text-[13px] font-semibold text-cocoa shadow-[0_2px_0_hsl(var(--tangerine-deep))]"
    >
      Book a 30-min chat · ${PRICES.first}
    </button>
  );
}

function Bubble({ role, children }) {
  const isUser = role === "user";
  return (
    <div className={cn("flex", isUser && "justify-end")}>
      <div
        className={cn(
          "max-w-[86%] rounded-2xl border px-3 py-2 text-[14.5px] leading-[1.55]",
          isUser
            ? "rounded-br-md border-tangerine-deep/30 bg-peach text-cocoa"
            : "rounded-bl-md border-cocoa/15 bg-cream text-cocoa",
        )}
      >
        {children}
      </div>
    </div>
  );
}

export default function AmandaBot() {
  const [messages, setMessages] = useState([{ id: "greeting", role: "assistant", content: GREETING }]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [turns, setTurns] = useState(0);
  const scrollerRef = useRef(null);
  const counterRef = useRef(0);
  const sessionRef = useRef(null);

  useEffect(() => {
    const el = scrollerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, sending]);

  const reachedLimit = turns >= MAX_TURNS;

  async function handleSend(raw) {
    const text = raw.trim();
    if (!text || sending || reachedLimit) return;

    if (!sessionRef.current) {
      sessionRef.current =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `s-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    }

    const history = messages
      .filter((message) => message.content)
      .map((message) => ({ role: message.role, content: message.content }));

    counterRef.current += 1;
    const id = counterRef.current;
    setMessages((m) => [...m, { id: `u-${id}`, role: "user", content: text }]);
    setInput("");
    setSending(true);
    setTurns((t) => t + 1);

    try {
      if (import.meta.env.VITE_PREVIEW) {
        // Preview only (claude.ai artifact): answer with Claude, using the same prompt as /api/chat.
        const { buildPrompt, FALLBACK_REPLY } = await import("@preview-prompt");
        const sample = window.claude?.use ? await window.claude.use("sample") : null;
        let reply = "(Preview) On the live site I'd answer this for real!";
        let suggest = true;
        if (sample) {
          try {
            const answer = await sample.json(buildPrompt(history, text), { modelTier: "default", cache: false });
            reply = (answer?.reply || "").trim() || FALLBACK_REPLY;
            suggest = Boolean(answer?.suggest_booking);
          } catch {
            reply = FALLBACK_REPLY;
            suggest = false;
          }
        }
        setMessages((m) => [...m, { id: `a-${id}`, role: "assistant", content: reply, showPurchase: suggest }]);
        return;
      }
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: sessionRef.current, message: text, history }),
      });
      if (!response.ok) throw new Error(`chat ${response.status}`);
      const result = await response.json();
      setMessages((m) => [
        ...m,
        { id: `a-${id}`, role: "assistant", content: result.reply, showPurchase: result.suggestBooking },
      ]);
      if (id === 1) track("bot_message");
    } catch {
      setMessages((m) => [
        ...m,
        {
          id: `e-${id}`,
          role: "assistant",
          content: "Oops, my connection hiccuped 🥲 Give it one more try?",
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="flex flex-col">
      <div
        ref={scrollerRef}
        className="soft-scroll h-[42vh] min-h-[268px] max-h-[440px] space-y-2.5 overflow-y-auto pr-1"
      >
        {messages.map((message) => (
          <Bubble key={message.id} role={message.role}>
            <p className="whitespace-pre-wrap">{message.content}</p>
            {message.showPurchase ? <BookCta /> : null}
          </Bubble>
        ))}

        {sending ? (
          <div className="flex items-end gap-1.5">
            <Image src={AMANDA.notebook} alt="" fittingType="fit" className="bob h-10 w-8 line-art" />
            <div className="rounded-2xl rounded-bl-md border border-cocoa/15 bg-cream px-3 py-2.5">
              <span className="flex gap-1">
                <span className="blink h-1.5 w-1.5 rounded-full bg-cocoa/50" />
                <span className="blink h-1.5 w-1.5 rounded-full bg-cocoa/50" style={{ animationDelay: "160ms" }} />
                <span className="blink h-1.5 w-1.5 rounded-full bg-cocoa/50" style={{ animationDelay: "320ms" }} />
              </span>
            </div>
          </div>
        ) : null}
      </div>

      {turns === 0 ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {SUGGESTIONS.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => handleSend(question)}
              className="btn-bounce rounded-full border border-tangerine-deep/35 bg-white px-2.5 py-1.5 text-left text-[12.5px] leading-tight text-cocoa/90 hover:border-tangerine-deep/70 hover:bg-peach-soft/60"
            >
              {question}
            </button>
          ))}
        </div>
      ) : null}

      {reachedLimit ? (
        <div className="mt-3 rounded-xl bg-peach-soft/70 p-3 text-center">
          <p className="text-[13px] leading-snug text-cocoa/80">
            That&rsquo;s a lot of good questions! For anything about your own situation, let&rsquo;s do a real chat.
          </p>
          <BookCta />
        </div>
      ) : (
        <form
          className="mt-3 flex items-end gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            handleSend(input);
          }}
        >
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            maxLength={500}
            placeholder="Ask me anything about Amanda…"
            aria-label="Ask Amanda Bot a question"
            className="h-11 flex-1 rounded-full border border-cocoa/20 bg-white px-4 text-[14.5px] text-cocoa placeholder:text-warm-gray/80 focus:border-tangerine-deep focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Send"
            disabled={!input.trim() || sending}
            className="btn-bounce flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-tangerine text-cocoa shadow-[0_2px_0_hsl(var(--tangerine-deep))] disabled:opacity-40"
          >
            <ArrowUp className="h-5 w-5" strokeWidth={2.6} />
          </button>
        </form>
      )}

      <p className="mt-2 text-[10.5px] leading-snug text-warm-gray">
        AI assistant trained on Amanda&rsquo;s materials, not Amanda herself. Chats may be reviewed to keep improving
        the bot.
      </p>
    </div>
  );
}