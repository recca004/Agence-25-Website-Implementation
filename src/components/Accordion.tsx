import { useState } from 'react';
import {
  Building2,
  Calendar,
  ChevronDown,
  Clock,
  Headphones,
  Laptop,
  Layers,
  RefreshCw,
  Send,
  Settings,
  Sparkles,
} from 'lucide-react';
import { FaqItem } from '../data/faq';

interface AccordionProps {
  items: FaqItem[];
  variant?: 'dark' | 'light';
  defaultOpenId?: string;
}

function FaqIcon({ icon }: { icon: FaqItem['icon'] }) {
  const iconClass = 'w-5 h-5 text-[var(--theme-accent-text)]';
  switch (icon) {
    case 'layers':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'clock':
      return <Clock className={iconClass} aria-hidden="true" />;
    case 'headset':
      return <Headphones className={iconClass} aria-hidden="true" />;
    case 'refresh':
      return <RefreshCw className={iconClass} aria-hidden="true" />;
    case 'building':
      return <Building2 className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'settings':
      return <Settings className={iconClass} aria-hidden="true" />;
    case 'send':
      return <Send className={iconClass} aria-hidden="true" />;
    case 'calendar':
      return <Calendar className={iconClass} aria-hidden="true" />;
    case 'laptop':
      return <Laptop className={iconClass} aria-hidden="true" />;
  }
}

export function Accordion({ items, defaultOpenId }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `accordion-btn-${item.id}`;
        const panelId = `accordion-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={`rounded-none border bg-[var(--theme-surface)] transition-colors duration-200 ${
              isOpen
                ? 'border-[var(--theme-accent)]'
                : 'border-[var(--theme-border)] hover:border-[var(--theme-border-strong)]'
            }`}
          >
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="w-full min-h-[64px] px-4 sm:px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <span className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                  <span className="w-10 h-10 rounded-none shrink-0 inline-flex items-center justify-center bg-[var(--theme-surface-alt)] border border-[var(--theme-border)]">
                    <FaqIcon icon={item.icon} />
                  </span>
                  <span className="text-base sm:text-[var(--font-size-accordion-question)] font-semibold leading-snug text-[var(--theme-text)]">
                    {item.question}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`w-5 h-5 shrink-0 text-[var(--theme-text-secondary)] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : 'rotate-0'
                  }`}
                />
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-4 sm:px-5 pb-5 pt-0"
            >
              <div className="pl-0 sm:pl-14 space-y-4">
                <p className="text-base leading-relaxed text-[var(--theme-text-secondary)]">
                  {item.answer}
                </p>

                {item.priceGuide && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {item.priceGuide.map((row) => (
                      <div
                        key={row.type}
                        className="rounded-none bg-[var(--theme-background)] border border-[var(--theme-border)] px-3 py-2.5"
                      >
                        <div className="font-label text-[var(--theme-text)] tabular-nums">
                          {row.range}
                        </div>
                        <div className="text-xs text-[var(--theme-text-secondary)] mt-1 leading-snug">
                          {row.type}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {item.note && (
                  <p className="text-xs text-[var(--theme-text-muted)] leading-relaxed">
                    {item.note}
                  </p>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
