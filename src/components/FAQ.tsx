import { Plus } from "lucide-react";
import { HOME_FAQS as FAQS } from "@/data/faqs";
import { Eyebrow } from "./ui/Brand";
import { Reveal, TextReveal } from "./ui/Reveal";

export function FAQ() {
  return (
    <section id="faq" className="relative overflow-hidden bg-white py-28 lg:py-36">
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>FAQ</Eyebrow>
          <TextReveal className="headline mt-5 text-[clamp(2.75rem,5.4vw,5rem)] text-amigo-dark" lines={["Questions?", <span key="g" className="text-gradient pr-2">We've got you.</span>]} />
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-[380px] text-[17px] leading-relaxed text-amigo-dark/60">
              Can't find what you're looking for? Say hi at{" "}
              <a href="mailto:support@amigohelp.ai" className="inline-block py-0.5 font-semibold text-amigo-purple underline-offset-4 hover:underline">
                support@amigohelp.ai
              </a>
              .
            </p>
          </Reveal>
        </div>

        {/* <details> keeps every answer in the HTML; sharing a name closes the others. */}
        <div className="border-t border-amigo-dark/10">
          {FAQS.map((f, i) => (
            <details key={f.q} name="home-faq" open={i === 0} className="group border-b border-amigo-dark/10">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left sm:py-7 [&::-webkit-details-marker]:hidden">
                <span className="text-[20px] font-bold tracking-[-0.02em] text-amigo-dark transition-colors duration-300 group-open:text-amigo-purple group-hover:text-amigo-purple sm:text-[24px]">
                  {f.q}
                </span>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-amigo-dark/5 text-amigo-dark transition duration-300 group-open:rotate-45 group-open:bg-amigo-purple group-open:text-white">
                  <Plus size={18} />
                </span>
              </summary>
              <p className="max-w-[640px] pb-7 text-[16px] leading-relaxed text-amigo-dark/65">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
