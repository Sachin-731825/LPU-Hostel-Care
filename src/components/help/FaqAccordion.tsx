import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { FaqItem } from '../../data/helpContent';

interface FaqAccordionProps {
  items: FaqItem[];
  openIds: string[];
  onToggle: (id: string) => void;
}

/**
 * Reusable accessible FAQ accordion for expandable/collapsible questions.
 */
export const FaqAccordion: React.FC<FaqAccordionProps> = ({
  items,
  openIds,
  onToggle,
}) => {
  if (items.length === 0) return null;

  return (
    <div className="help-faq-list">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div
            key={item.id}
            className={`help-faq-item ${isOpen ? 'open' : ''}`}
          >
            <button
              type="button"
              className="help-faq-trigger"
              onClick={() => onToggle(item.id)}
              aria-expanded={isOpen}
              aria-controls={`${item.id}-panel`}
              id={`${item.id}-trigger`}
            >
              <div className="help-faq-question-group">
                <span className="help-faq-category">{item.category}</span>
                <span className="help-faq-question">{item.question}</span>
              </div>
              <span className="help-faq-chevron" aria-hidden="true">
                {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </span>
            </button>

            {isOpen && (
              <div
                id={`${item.id}-panel`}
                role="region"
                aria-labelledby={`${item.id}-trigger`}
                className="help-faq-answer"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
