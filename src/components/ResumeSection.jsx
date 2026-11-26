import { motion, useReducedMotion } from 'framer-motion';
import {
  Briefcase,
  Code2,
  Compass,
  GraduationCap,
  Printer,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  educationList,
  heroData,
  profile,
  technicalSkills,
} from '../data/portfolioData';
import SectionHeading from './SectionHeading';

function SkillGroupCard({ title, items, icon: Icon }) {
  return (
    <div className="p-5 sm:p-6 rounded-xl bg-[#FFFFFF] border border-[#E8E8E2] shadow-xs hover:border-[#D1D1C7] transition-all duration-200">
      <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-[#EFEFEA]">
        {Icon && (
          <div className="w-8 h-8 rounded-lg bg-[#F3F3EF] flex items-center justify-center text-[#121316]">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <h3 className="font-bold text-sm sm:text-base text-[#121316] tracking-tight">
          {title}
        </h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <div
            key={item.name}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#F8F8F5] border border-[#E5E5DF] text-xs font-medium text-[#27272A] hover:bg-[#F0F0EB] transition-colors"
          >
            <span>{item.name}</span>
            <span className="text-[10px] font-mono text-[#71717A] bg-[#EDEDE8] px-1.5 py-0.5 rounded">
              {item.level}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ResumeSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="resume"
      className="py-20 sm:py-28 border-t border-[#EAEAE5] scroll-mt-16 bg-[#FBFBF9]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeading
            eyebrow="RESUME & BACKGROUND"
            title="Education, skills & objective."
            subtitle="My academic journey and technical profile."
            description="An accurate overview of my academic qualifications at DSEU, prior engineering diploma, technical skills, and internship readiness."
            className="mb-0"
          />

          <div className="shrink-0 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#121316] text-[#FBFBF9] hover:bg-[#27282D] text-xs font-semibold font-mono transition-all shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-600 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-lime-400" />
              <span>Print / Save Resume</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Career Objective + Education */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-10"
          >
            {/* Career Objective */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Target className="w-4 h-4 text-lime-700" />
                <h3 className="font-mono text-xs uppercase tracking-wider font-bold text-[#55565B]">
                  Career Objective
                </h3>
              </div>

              <article className="p-6 rounded-2xl bg-white border border-[#E8E8E2] shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-bold text-lg text-[#121316]">
                      {profile.targetRole}
                    </h4>
                    <span className="text-xs px-2 py-0.5 rounded bg-lime-100 text-lime-800 font-mono font-medium">
                      {profile.status.badge}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#71717A]">
                    {profile.location}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#4E4F56] leading-relaxed mb-4">
                  {heroData.description} {heroData.secondaryLine}
                </p>
                <div className="pt-3 border-t border-[#EDEDE8] flex flex-wrap gap-1.5">
                  {['Python', 'Software Development', 'Web Technologies', 'AI & ML'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[11px] font-mono rounded bg-[#F4F4F0] text-[#333438] border border-[#E5E5DF]"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </article>
            </div>

            {/* Education */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <GraduationCap className="w-4 h-4 text-lime-700" />
                <h3 className="font-mono text-xs uppercase tracking-wider font-bold text-[#55565B]">
                  Education &amp; Academics
                </h3>
              </div>

              <div className="space-y-4">
                {educationList.map((edu) => (
                  <article
                    key={edu.degree}
                    className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E8E8E2] shadow-xs hover:border-[#D1D1C7] transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-bold text-base text-[#121316]">
                          {edu.degree}
                        </h4>
                        <span className="text-[11px] px-2 py-0.5 rounded bg-[#F4F4F0] text-[#38393D] border border-[#E5E5DF] font-mono font-medium">
                          {edu.scoreLabel}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-[#71717A]">
                        {edu.period}
                      </span>
                    </div>
                    <div className="text-sm text-[#55565B] mb-2 font-medium">
                      {edu.institution}
                    </div>
                    <p className="text-xs sm:text-sm text-[#6C6D74] leading-relaxed">
                      {edu.highlights}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Technical Skills & Profile Details */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-2 mb-6">
              <Code2 className="w-4 h-4 text-lime-700" />
              <h3 className="font-mono text-xs uppercase tracking-wider font-bold text-[#55565B]">
                Technical Skills &amp; Info
              </h3>
            </div>

            <div className="space-y-4">
              <SkillGroupCard
                title="Technical Skills"
                items={technicalSkills.languages}
                icon={Code2}
              />
              <SkillGroupCard
                title="Areas of Interest"
                items={technicalSkills.interests}
                icon={Compass}
              />
              <SkillGroupCard
                title="Additional Information"
                items={technicalSkills.readiness}
                icon={Briefcase}
              />

              <div className="p-5 sm:p-6 rounded-xl bg-[#F4F4F0] border border-[#E2E2DC]">
                <div className="flex items-center gap-2 mb-2 text-xs font-mono uppercase tracking-wider font-bold text-[#121316]">
                  <Sparkles className="w-3.5 h-3.5 text-lime-700" />
                  <span>Internship Snapshot</span>
                </div>
                <p className="text-xs sm:text-sm text-[#4E4F56] leading-relaxed">
                  Combining a Diploma in Mechanical Engineering (7.00 CGPA) with an ongoing
                  B.Tech in Computer Science &amp; Engineering at DSEU — ready to contribute,
                  adapt, and grow in a collaborative engineering team.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
