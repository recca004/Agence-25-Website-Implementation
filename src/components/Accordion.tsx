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
  variant: 'dark' | 'light';
  defaultOpenId?: string;
}

function FaqIcon({ icon, variant }: { icon: FaqItem['icon']; variant: 'dark' | 'light' }) {
  const iconClass = variant === 'dark' ? 'w-5 h-5 text-[#25A4F0]' : 'w-5 h-5 text-[#0693E3]';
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

export function Accordion({ items, variant, defaultOpenId }: AccordionProps) {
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

        const cardClasses =
          variant === 'dark'
            ? isOpen
              ? 'bg-[#0A1934]/95 border-[#0693E3]/70 shadow-[0_0_28px_rgba(6,147,227,0.14)]'
              : 'bg-[#0A1428]/85 border-white/12 hover:border-white/25'
            : isOpen
            ? 'bg-white border-[#0693E3]/55 shadow-sm'
            : 'bg-white border-[#D9E5EF] hover:border-[#93C5FD]';

        const iconBoxClasses =
          variant === 'dark'
            ? 'bg-[#0693E3]/15 border border-[#0693E3]/30'
            : 'bg-[#E8F5FD] border border-[#CBE6FA]';

        return (
          <div
            key={item.id}
            className={`rounded-2xl border transition-colors duration-200 ${cardClasses}`}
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
                  <span
                    className={`w-10 h-10 rounded-xl shrink-0 inline-flex items-center justify-center ${iconBoxClasses}`}
                  >
                    <FaqIcon icon={item.icon} variant={variant} />
                  </span>
                  <span
                    className={`text-base sm:text-[1.0625rem] font-semibold leading-snug ${
                      variant === 'dark' ? 'text-white' : 'text-[#0B1220]'
                    }`}
                  >
                    {item.question}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : 'rotate-0'
                  } ${variant === 'dark' ? 'text-[#D1D5DB]' : 'text-[#334155]'}`}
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
                <p
                  className={`text-[0.95rem] leading-relaxed ${
                    variant === 'dark' ? 'text-[#D1D5DB]' : 'text-[#334155]'
                  }`}
                >
                  {item.answer}
                </p>

                {item.priceGuide && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {item.priceGuide.map((row) => (
                      <div
                        key={row.type}
                        className="rounded-xl bg-[#050B17]/80 border border-white/12 px-3 py-2.5"
                      >
                        <div className="text-xs font-semibold text-white tabular-nums">
                          {row.range}
                        </div>
                        <div className="text-[11px] text-[#9CA3AF] mt-0.5 leading-snug">
                          {row.type}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {item.note && (
                  <p className="text-xs text-[#9CA3AF] leading-relaxed">{item.note}</p>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
