import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQ } from "@/lib/content";
import { Eyebrow, Reveal } from "./Reveal";

export const Faq = () => (
  <section id="faq" data-testid="faq-section" className="py-24 sm:py-32">
    <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
      <Reveal>
        <Eyebrow>FAQ</Eyebrow>
        <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-5xl">Najczęstsze pytania</h2>
      </Reveal>
      <Reveal delay={0.1}>
        <Accordion type="single" collapsible className="border-t border-white/10">
          {FAQ.map((f) => (
            <AccordionItem key={f.key} value={f.key} data-testid={`faq-item-${f.key}`} className="border-white/10">
              <AccordionTrigger className="py-6 text-left font-display text-lg font-semibold text-white hover:no-underline hover:text-mint">
                <h3>{f.q}</h3>
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-relaxed text-zinc-400">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </div>
  </section>
);
