import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn';

export function AccordionItem({ question, answer, isOpen, onToggle }) {
  return (
    <div className="border-b border-[#DFDDD6] last:border-none">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full py-5 flex items-center justify-between text-left gap-4 group cursor-pointer"
      >
        <span className="text-sm sm:text-base font-semibold text-[#0A0A0C] group-hover:text-[#0070F3] transition-colors">
          {question}
        </span>
        <div
          className={cn(
            'w-9 h-9 rounded-[10px] bg-[#F4F3EF] border border-[#DFDDD6] flex items-center justify-center shrink-0 transition-transform duration-200 text-[#55555E]',
            isOpen && 'rotate-180 bg-[#0070F3] border-[#0070F3] text-white'
          )}
        >
          <ChevronDown className="w-4 h-4" />
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-[#55555E] leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Accordion({ items, allowMultiple = false, className }) {
  const [openIndexes, setOpenIndexes] = useState([0]);

  const handleToggle = (index) => {
    if (allowMultiple) {
      setOpenIndexes((prev) =>
        prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
      );
    } else {
      setOpenIndexes((prev) => (prev.includes(index) ? [] : [index]));
    }
  };

  return (
    <div
      className={cn(
        'bg-white border border-[#E2E8F0] rounded-[10px] px-4 sm:px-6 lg:px-8 py-2',
        className
      )}
    >
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          question={item.question}
          answer={item.answer}
          isOpen={openIndexes.includes(index)}
          onToggle={() => handleToggle(index)}
        />
      ))}
    </div>
  );
}
