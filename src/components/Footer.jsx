import { ArrowUp, Mail, Phone, Terminal } from 'lucide-react';
import { profile } from '../data/portfolioData';

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#E8E8E2] bg-[#F4F4F0] py-12 text-[#55565B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:items-start text-center sm:text-left gap-1">
            <div className="flex items-center justify-center sm:justify-start gap-2 font-mono font-bold text-sm text-[#121316]">
              <Terminal className="w-4 h-4 text-lime-600" />
              <span>{profile.name}</span>
              <span className="text-xs font-normal text-[#71717A]">
                — B.Tech Computer Science &amp; Engineering
              </span>
            </div>
            <p className="text-xs text-[#71717A]">
              Built with React, Tailwind CSS &amp; Framer Motion. Seeking a General CSE
              Internship.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <a
                href={`mailto:${profile.email}`}
                className="p-2 rounded-lg text-[#55565B] hover:text-[#121316] hover:bg-[#EAEAE5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-600"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`tel:${profile.phone}`}
                className="p-2 rounded-lg text-[#55565B] hover:text-[#121316] hover:bg-[#EAEAE5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-600"
                aria-label="Call Phone"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EAEAE5] text-[#121316] hover:bg-[#E0E0DB] text-xs font-mono font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-600 cursor-pointer"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#E5E5DF] flex flex-col sm:flex-row items-center justify-between text-xs text-[#8A8B92]">
          <span>
            © {currentYear} {profile.name}. All rights reserved.
          </span>
          <span className="font-mono text-[11px] mt-2 sm:mt-0">
            DSEU · {profile.location}
          </span>
        </div>
      </div>
    </footer>
  );
}
