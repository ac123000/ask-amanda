import { Image } from "@/components/ui/image";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { X } from "lucide-react";
import { AMANDA } from "@/lib/amandaImages";
import { PRICES, openCheckout } from "@/lib/amandaConfig";

function Part({ image, title, children }) {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-3">
        <Image
          src={image}
          alt="Line drawing of Amanda"
          fittingType="fit"
          className="h-[86px] w-[70px] shrink-0 line-art"
        />
        <h3 className="font-heading text-[19px] leading-tight text-cocoa sm:text-[21px]">{title}</h3>
      </div>
      <div className="space-y-2.5 text-[15.5px] leading-[1.7] text-cocoa/85">{children}</div>
    </section>
  );
}

export default function WhyAmandaDialog({ open, onOpenChange, onReplayIntro }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="left-0 top-0 grid h-[100dvh] w-full max-w-none translate-x-0 translate-y-0 grid-rows-[auto_minmax(0,1fr)] gap-0 overflow-hidden rounded-none border-cocoa/20 bg-cream p-0 [&>button]:hidden sm:left-1/2 sm:top-1/2 sm:h-auto sm:max-h-[88vh] sm:max-w-[620px] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-cocoa/15 bg-peach px-4 py-2.5">
          <DialogTitle className="font-heading text-base font-semibold tracking-tight text-cocoa">
            Why Amanda?
          </DialogTitle>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close"
            className="btn-bounce flex h-7 w-7 items-center justify-center rounded-full border border-cocoa/30 bg-cream/70 text-cocoa"
          >
            <X className="h-4 w-4" strokeWidth={2.6} />
          </button>
        </div>

        <div className="soft-scroll min-h-0 space-y-6 overflow-y-auto px-4 py-5 sm:px-6">
          <Part image={AMANDA.wave} title="Hi, I'm Amanda!">
            <p>
              Hi, so glad you found me! Here&rsquo;s a little more about me. Before coaching, I was actually the{" "}
              <span className="marker">interviewer</span>! At Citi, I interviewed students from my school for
              front-office roles, and my feedback helped decide who moved on to the final round. I&rsquo;ve read so many
              resumes and heard so many &ldquo;tell me about yourself&rdquo;s, so I kind of know what makes an
              interviewer smile.
            </p>
            <p>
              Of course, I&rsquo;ve also been the nervous candidate. I got interviews or offers at 3 of 5 top investment
              banks and 2 of 3 top consulting firms. I remember refreshing my inbox about a hundred times a day and
              really wishing I had someone to just ask. Now I get to be that someone for you.
            </p>
            <p>
              Along the way I tried banking, trading, research and marketing, and now I&rsquo;m a PM (promoted, yay!).
              Each one was totally different, so I can tell you what they&rsquo;re actually like.
            </p>
            <p>
              School stuff is my thing too: transferring, picking a major, or just figuring out what you like. I once
              helped a student transfer to the Ivy League. School and career both count!
            </p>
            <p>
              And my secret weapon: <span className="marker">friends in basically every industry</span>. Wondering what
              a job is really like? I&rsquo;ll ask around and get you the real scoop. Most people I talk to are in the US
              or Asia-Pacific, so both hiring worlds feel familiar to me.
            </p>
          </Part>

          <div className="flex items-center justify-center gap-2" aria-hidden="true">
            <span className="h-px w-10 bg-cocoa/15" />
            <span className="font-hand text-[18px] text-tangerine-deep">ooh, next part</span>
            <span className="h-px w-10 bg-cocoa/15" />
          </div>

          <Part image={AMANDA.latte} title="What happens in our first 30 minutes?">
            <p>
              Super chill, like a coffee chat. You tell me where you are and where you want to go, I ask a few
              questions, and I tell you honestly what I think. You&rsquo;ll leave with at least one{" "}
              <span className="marker">next step</span>, and we&rsquo;ll both kind of know if we click.
            </p>
            <p>
              Never done coaching before? Honestly, that&rsquo;s most people I talk to. You don&rsquo;t need to prep
              anything. Just come as you are.
            </p>
          </Part>

          <div className="flex items-center justify-center gap-2" aria-hidden="true">
            <span className="h-px w-10 bg-cocoa/15" />
            <span className="font-hand text-[18px] text-tangerine-deep">and one more thing</span>
            <span className="h-px w-10 bg-cocoa/15" />
          </div>

          <Part image={AMANDA.sitting} title="Why I'm a little picky">
            <p>
              I only work with a few people at a time, so I can really be there for each of you. That&rsquo;s what the
              first 30 minutes is for: <span className="marker">seeing if we click</span>! If we do, I&rsquo;ll find a
              time that works for you, and you just hop back here to book. If not, no worries, I&rsquo;ll still point you
              somewhere helpful.
            </p>
          </Part>

          <div className="rounded-2xl border border-tangerine-deep/30 bg-peach-soft/70 p-4 text-center">
            <p className="font-heading text-[17px] text-cocoa">Ready to meet? Let&rsquo;s start with 30 minutes.</p>
            <button
              type="button"
              onClick={() => openCheckout("firstChat")}
              className="btn-bounce mt-2.5 w-full rounded-full bg-tangerine px-4 py-2.5 font-heading text-[15px] font-semibold text-cocoa shadow-[0_3px_0_hsl(var(--tangerine-deep))]"
            >
              Purchase · 30 min · ${PRICES.first}
            </button>
            <button
              type="button"
              onClick={onReplayIntro}
              className="mt-2 font-hand text-[16px] text-tangerine-deep underline decoration-tangerine-deep/40 underline-offset-4"
            >
              watch my intro again
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}