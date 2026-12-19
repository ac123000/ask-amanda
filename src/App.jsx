import { useEffect, useState } from "react";
import { track } from "@/lib/analytics";
import SiteHeader from "@/components/amanda/SiteHeader";
import QuoteNote from "@/components/amanda/QuoteNote";
import PurchaseBox from "@/components/amanda/PurchaseBox";
import SiteFooter from "@/components/amanda/SiteFooter";
import Divider from "@/components/amanda/Divider";
import FramedBox from "@/components/amanda/FramedBox";
import AmandaBot from "@/components/bot/AmandaBot";
import IntroOverlay from "@/components/intro/IntroOverlay";
import WhyAmandaDialog from "@/components/amanda/WhyAmandaDialog";
import { BACKGROUND, INTRO_SEEN_KEY } from "@/lib/amandaConfig";

export default function App() {
  const [introOpen, setIntroOpen] = useState(false);
  const [whyOpen, setWhyOpen] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(INTRO_SEEN_KEY)) setIntroOpen(true);
    } catch {
      setIntroOpen(true);
    }
    track("page_view", { page: "home" });
  }, []);

  const finishIntro = () => {
    try {
      localStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      /* private mode: the intro simply shows again next visit */
    }
    setIntroOpen(false);
    track("intro_complete");
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      <div data-bg={BACKGROUND} className={`bg-field ${BACKGROUND === "gingham" ? "gingham-field" : ""} min-h-[100dvh] px-2.5 py-4 sm:px-6 sm:py-10`}>
        <main className="mx-auto w-full max-w-[620px] rounded-[26px] border border-cocoa/20 bg-cream p-2.5 shadow-[0_16px_50px_-30px_hsl(var(--cocoa)/0.55)] sm:p-6">
          <SiteHeader onOpenWhy={() => setWhyOpen(true)} />

          <div className="mt-3 space-y-3.5">
            <QuoteNote />

            <FramedBox
              title="Ask Amanda"
              right={
                <span className="flex items-center gap-1 font-hand text-[15px] leading-none text-cocoa/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-tangerine-deep" aria-hidden="true" />
                  online
                </span>
              }
            >
              <AmandaBot />
            </FramedBox>

            <Divider />

            <PurchaseBox />
          </div>

          <SiteFooter />
        </main>
      </div>

      <WhyAmandaDialog
        open={whyOpen}
        onOpenChange={setWhyOpen}
        onReplayIntro={() => {
          setWhyOpen(false);
          setIntroOpen(true);
        }}
      />
      <IntroOverlay open={introOpen} onFinish={finishIntro} />
    </>
  );
}