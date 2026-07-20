import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface FaqAccordionProps {
  faqs: FAQItem[];
}

export default function FaqAccordion({ faqs }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
              isOpen
                ? 'bg-zinc-900/40 border-white/10 shadow-lg shadow-black/20'
                : 'bg-zinc-950/20 border-white/5 hover:border-white/10'
            }`}
          >
            <button
              onClick={() => toggleAccordion(index)}
              className="w-full px-6 py-5 md:py-6 flex items-start gap-4 text-left justify-between cursor-pointer focus:outline-none"
            >
              <div className="flex gap-4">
                <div className={`p-1.5 rounded-lg border mt-0.5 hidden sm:block ${
                  isOpen
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                    : 'bg-white/5 border-white/5 text-neutral-500'
                }`}>
                  <HelpCircle className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-emerald-400 tracking-wider uppercase block mb-1">
                    {faq.category}
                  </span>
                  <h4 className="font-display font-semibold text-base md:text-lg text-white">
                    {faq.question}
                  </h4>
                </div>
              </div>
              <span className={`p-1 rounded-full border border-white/5 bg-white/[0.02] text-neutral-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-emerald-400' : ''}`}>
                <ChevronDown className="w-5 h-5" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                >
                  <div className="px-6 pb-6 pt-1 sm:pl-16 text-sm md:text-base text-neutral-400 leading-relaxed border-t border-white/5">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
