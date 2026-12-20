import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useDict } from "@/i18n/t";

const TITLE = {
  fr: ["Questions ", "fréquentes"],
  en: ["Frequently asked ", "questions"],
  es: ["Preguntas ", "frecuentes"],
  pt: ["Perguntas ", "frequentes"],
  it: ["Domande ", "frequenti"],
  de: ["Häufige ", "Fragen"],
  ru: ["Частые ", "вопросы"],
  nl: ["Veelgestelde ", "vragen"],
  no: ["Ofte stilte ", "spørsmål"],
};

export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const title = useDict(TITLE);
  return (
    <section className="my-12">
      <h2 className="text-3xl">{title[0]}<em>{title[1]}</em></h2>
      <div className="mt-6 divide-y divide-border">
        {items.map((it, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className="py-4">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 text-left group"
                aria-expanded={isOpen}
              >
                <span className="font-medium text-foreground group-hover:text-terracotta transition-colors">
                  {it.q}
                </span>
                <ChevronDown className={`h-4 w-4 text-terracotta shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && <div className="mt-3 text-muted-foreground leading-relaxed"><div dangerouslySetInnerHTML={{ __html: it.a }} /></div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
