import { ArrowUpRight } from 'lucide-react';
import { sitePath } from '../utils/navigation';

export interface ApprovedTestimonial {
  quote: string;
  authorOrOrganisation: string;
  projectTitle: string;
  projectSubtitle: string;
  projectImage: string;
  projectImageAlt: string;
  projectRoute: string;
}

interface ClientFeedbackSectionProps {
  testimonials: ApprovedTestimonial[];
  onNavigate: (path: string) => void;
}

export function ClientFeedbackSection({
  testimonials,
  onNavigate,
}: ClientFeedbackSectionProps) {
  if (testimonials.length === 0) {
    return null;
  }

  const item = testimonials[0];

  return (
    <section
      id="client-feedback"
      aria-labelledby="about-client-view-heading"
      className="section bg-[#FAFAF8] text-[#0B1220] border-t border-[#D9E5EF]"
    >
      <div className="container-standard">
        <div className="max-w-2xl space-y-3 mb-10">
          <div className="flex items-center gap-3">
            <p className="font-label uppercase text-[#334155]">06 / A CLIENT’S VIEW</p>
            <span className="w-10 h-[2px] bg-[#0693E3]" aria-hidden="true" />
          </div>
          <h2
            id="about-client-view-heading"
            className="font-extrabold tracking-[-0.03em] leading-[1.05]"
            style={{ fontSize: 'var(--h2-size)' }}
          >
            <span className="text-[#0B1220]">A client’s </span>
            <span className="text-[#0693E3]">view.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-3">
            <div className="overflow-hidden border border-[#D9E5EF] bg-white">
              <img
                src={sitePath(item.projectImage)}
                alt={item.projectImageAlt}
                className="w-full h-auto block object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#D9E5EF]">
              <div>
                <div className="text-sm font-extrabold text-[#0B1220]">{item.projectTitle}</div>
                <div className="font-label uppercase text-[#334155] mt-0.5">
                  {item.projectSubtitle}
                </div>
              </div>
              <a
                href={sitePath(item.projectRoute)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.projectRoute);
                }}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 border border-[#0693E3] text-[#006DAA] hover:bg-[#E8F5FD] text-xs font-semibold transition-colors"
              >
                <span>View the project</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#E8F5FD] border border-[#CBE6FA] p-8 sm:p-10 space-y-5">
            <blockquote className="text-lg sm:text-xl font-medium text-[#0B1220] leading-[1.55]">
              {item.quote}
            </blockquote>
            <p className="font-label uppercase text-[#006DAA] pt-4 border-t border-[#CBE6FA]">
              {item.authorOrOrganisation}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
