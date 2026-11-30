import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { EASE } from "@/lib/motion";
import { requestPricingView } from "@/utils/pricingView";

// Once per page load: a refresh can show it again, moving between pages inside the app doesn't.
let dismissed = false;

/** A small offer bar, shown once the visitor is halfway down the page. */
export function OfferBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    const onScroll = () => {
      if (window.scrollY < (document.documentElement.scrollHeight - window.innerHeight) / 2) return;
      setOpen(true);
      window.removeEventListener("scroll", onScroll);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => {
    dismissed = true;
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          aria-label="Offer"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-[520px] items-center gap-3 rounded-2xl border border-amigo-border bg-[var(--c-card)] py-3 pl-4 pr-2 shadow-[0_24px_60px_-20px_rgba(40,10,90,0.5)]"
        >
          <p className="flex-1 text-[14px] leading-snug text-amigo-dark">
            <strong className="text-amigo-purple">50% off</strong> your first month of Amigo.
          </p>
          <a
            href="/#pricing"
            onClick={() => {
              requestPricingView("monthly");
              close();
            }}
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-amigo-purple px-4 text-[13.5px] font-semibold text-white"
          >
            See offer <ArrowRight size={15} />
          </a>
          <button
            type="button"
            onClick={close}
            aria-label="Dismiss offer"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-amigo-dark/55 transition-colors hover:text-amigo-dark"
          >
            <X size={17} />
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
