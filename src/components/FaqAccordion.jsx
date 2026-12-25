import { useState } from "react";

export function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className="border border-slate-200 rounded-xl bg-white">
            <button
              onClick={() => toggle(idx)}
              className="w-full text-left px-5 py-4 flex justify-between items-center font-medium text-slate-900"
            >
              <span>{item.q}</span>
              <span className="text-teal-700">{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen && (
              <div className="px-5 pb-4 text-slate-600 text-sm leading-relaxed">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
