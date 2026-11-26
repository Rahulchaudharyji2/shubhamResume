import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, BrainCircuit, Code2, Globe, Terminal } from 'lucide-react';
import { areasOfInterest } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const iconMap = {
  '01': Code2,
  '02': Terminal,
  '03': Globe,
  '04': BrainCircuit,
};

export default function Interests() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="interests"
      className="py-20 sm:py-28 border-t border-[#EAEAE5] scroll-mt-16 bg-[#FAFAF8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="AREAS OF INTEREST"
          title="What I'm focused on."
          subtitle="Exploring software, Python, web, and AI."
          description="Building a solid foundation across core software engineering tracks while preparing to contribute to real-world technical projects."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {areasOfInterest.map((item, idx) => {
            const Icon = iconMap[item.number] || Code2;
            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF] border border-[#E8E8E2] hover:border-[#CFCFC7] shadow-xs transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs font-bold text-lime-700 bg-lime-50 px-2.5 py-1 rounded-md border border-lime-200">
                      /{item.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#F4F4F0] flex items-center justify-center text-[#121316] group-hover:bg-[#121316] group-hover:text-white transition-colors duration-200">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#121316] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#55565B] leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#F4F4F0] text-[#47484F] border border-[#E5E5DF]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#121316] hover:text-lime-700 font-mono transition-colors group/link"
                  >
                    <span>Connect on internship opportunities</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-12 p-4 rounded-xl bg-[#F0F0EB] border border-[#E2E2DC] flex flex-col sm:flex-row items-center justify-between text-xs text-[#5E5F65] gap-2">
          <span>
            // Seeking a General CSE Internship to learn new technologies and solve practical challenges.
          </span>
          <span className="font-mono font-medium text-[#121316]">
            Open to internship opportunities
          </span>
        </div>
      </div>
    </section>
  );
}
