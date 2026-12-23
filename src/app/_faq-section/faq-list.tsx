"use client";

import { useState } from "react";

import { FAQ_ITEMS } from "./data";

export function FaqList() {
  const [open, setOpen] = useState<number[]>([]);

  return (
    <ul className="border-t-foreground mt-8 border-t md:mt-14">
      {FAQ_ITEMS.map(({ question, answer }, i) => {
        const isOpen = open.includes(i);
        return (
          <li key={question} className="border-b-foreground/25 border-b">
            <div className="m-acc" data-open={isOpen || undefined}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  onClick={() =>
                    setOpen((c) =>
                      isOpen ? c.filter((n) => n !== i) : [...c, i],
                    )
                  }
                  className="flex w-full cursor-pointer items-center gap-x-4 py-5 text-left font-bold md:py-7 md:text-lg"
                >
                  <span>{question}</span>
                  <span
                    aria-hidden
                    className="m-acc-icon ml-auto size-4 shrink-0"
                  />
                </button>
              </h3>
              <div id={`faq-panel-${i}`} className="m-acc-panel">
                <div>
                  <p className="typography-body-md pb-6 md:max-w-[52rem] md:pb-8">
                    {answer}
                  </p>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
