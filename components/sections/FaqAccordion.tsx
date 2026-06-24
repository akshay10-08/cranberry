"use client";

import { useState } from "react";
import SectionHeading from "@/components/shared/SectionHeading";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import { FAQ_TABS } from "@/lib/constants";

export default function FaqAccordion() {
  const [activeTab, setActiveTab] = useState(FAQ_TABS[0].id);
  const [openItem, setOpenItem] = useState<string | null>(null);

  const currentTab = FAQ_TABS.find((t) => t.id === activeTab) ?? FAQ_TABS[0];

  return (
    <section id="faq" className="scroll-mt-24 bg-ivory py-16 md:py-20 px-6">
      <div className="max-w-[800px] mx-auto">
        <RevealOnScroll>
          <SectionHeading eyebrow="FAQ" accentWord="Questions">
            Frequently Asked Questions
          </SectionHeading>
        </RevealOnScroll>

        {/* Tabs */}
        <div className="flex flex-wrap gap-1 mt-6 mb-6 border-b border-gold/10 overflow-x-auto">
          {FAQ_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setOpenItem(null);
              }}
              className={`font-sans text-xs px-3 py-2 border-b-2 transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? "border-gold text-charcoal font-medium"
                  : "border-transparent text-muted hover:text-charcoal"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Accordion */}
        <div className="space-y-0">
          {currentTab.items.map((item, i) => {
            const key = `${currentTab.id}-${i}`;
            const isOpen = openItem === key;

            return (
              <div key={key} className="border-b border-gold/10">
                <button
                  onClick={() => setOpenItem(isOpen ? null : key)}
                  className="w-full flex justify-between items-center py-3 text-left gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-sans text-sm text-charcoal font-medium">
                    {item.question}
                  </span>
                  <svg
                    className={`w-4 h-4 text-gold flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>

                <div
                  className="accordion-panel"
                  data-open={isOpen ? "true" : "false"}
                >
                  <div>
                    <p className="pb-3 text-muted font-sans text-xs leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
