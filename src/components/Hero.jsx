import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Code2, GitBranch, Terminal } from 'lucide-react';
import { coreFocusStrip, heroData, profile } from '../data/portfolioData';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="home"
      className="pt-28 sm:pt-36 pb-16 sm:pb-24 relative overflow-hidden"
    >
      <div className="absolute inset-0 tech-grid-pattern opacity-40 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center"
        >
          {/* Left Intro Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.div variants={itemVariants} className="mb-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDEDE7] border border-[#DCDCD5] text-xs font-mono text-[#38393D]">
                <span className="w-2 h-2 rounded-full bg-lime-500 animate-pulse" />
                <span className="font-semibold text-neutral-800">
                  {profile.status.badge}
                </span>
                <span className="text-[#84858B] hidden sm:inline">
                  · {profile.institutionShort}
                </span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-[#5E5F66] font-semibold block mb-3">
                {heroData.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#121316] leading-[1.08] mb-6"
            >
              {heroData.headingPrefix}{' '}
              <br />
              <span className="text-[#55565C] font-semibold">
                {heroData.headingAccent}
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-[#404147] leading-relaxed max-w-2xl mb-3"
            >
              {heroData.description}
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base text-[#686970] leading-relaxed max-w-2xl mb-8"
            >
              {heroData.secondaryLine}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3.5 mb-10"
            >
              <a
                href={heroData.primaryCta.href}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#121316] text-[#FBFBF9] hover:bg-[#27282D] text-sm font-semibold transition-all shadow-xs active:scale-[0.99] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-600"
              >
                <span>{heroData.primaryCta.label}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={heroData.secondaryCta.href}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-[#121316] border border-[#DFDFD8] hover:border-[#121316] hover:bg-[#F5F5F1] text-sm font-semibold transition-all active:scale-[0.99] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-600"
              >
                <span>{heroData.secondaryCta.label}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[#585960]"
            >
              {heroData.highlights.map((item) => (
                <div key={item} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-lime-600" />
                  <span>{item}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Terminal Profile Card */}
          <motion.div variants={itemVariants} className="lg:col-span-5">
            <div className="relative">
              <div className="w-full bg-[#18181B] text-slate-200 border border-[#27272A] rounded-2xl shadow-xl overflow-hidden font-mono text-xs">
                <div className="bg-[#121214] px-4 py-3 border-b border-[#27272A] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                    </div>
                    <span className="ml-2 text-[11px] text-[#A1A1AA] flex items-center gap-1">
                      <Terminal className="w-3 h-3 text-slate-400" />
                      student_profile.py
                    </span>
                  </div>
                  <span className="text-[10px] text-[#71717A] bg-[#27272A] px-2 py-0.5 rounded">
                    SHUBHAM / CSE
                  </span>
                </div>

                <div className="p-4 sm:p-5 overflow-x-auto text-[11px] sm:text-[12px] leading-relaxed">
                  <div className="text-[#71717A] italic mb-2">
                    # Shubham — B.Tech CSE Student @ DSEU
                  </div>
                  <div>
                    <span className="text-amber-300">student</span>
                    {' = {'}
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-300">&quot;name&quot;</span>:{' '}
                    <span className="text-emerald-400">&quot;Shubham&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-300">&quot;degree&quot;</span>:{' '}
                    <span className="text-emerald-400">
                      &quot;B.Tech Computer Science &amp; Engg&quot;
                    </span>
                    ,
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-300">&quot;university&quot;</span>:{' '}
                    <span className="text-emerald-400">
                      &quot;DSEU (Expected 2027)&quot;
                    </span>
                    ,
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-300">&quot;language&quot;</span>:{' '}
                    <span className="text-emerald-400">&quot;Python&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-300">&quot;interests&quot;</span>: [
                    <span className="text-emerald-400">&quot;Software Dev&quot;</span>,{' '}
                    <span className="text-emerald-400">&quot;Web Tech&quot;</span>,{' '}
                    <span className="text-emerald-400">&quot;AI &amp; ML&quot;</span>],
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-300">&quot;target_role&quot;</span>:{' '}
                    <span className="text-emerald-400">
                      &quot;General CSE Internship&quot;
                    </span>
                    ,
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-300">&quot;open_to_internships&quot;</span>:{' '}
                    <span className="text-violet-400 font-semibold">True</span>
                  </div>
                  <div>{'}'}</div>
                  <div className="mt-3 text-[#71717A]">
                    <span className="text-violet-400">print</span>(
                    <span className="text-emerald-400">
                      &quot;Ready to learn &amp; contribute.&quot;
                    </span>
                    )
                  </div>
                </div>

                <div className="px-4 py-2 bg-[#121214] border-t border-[#27272A] flex items-center justify-between text-[11px] text-[#A1A1AA]">
                  <div className="flex items-center gap-2">
                    <GitBranch className="w-3.5 h-3.5 text-lime-400" />
                    <span>main</span>
                    <span className="text-[#52525B]">·</span>
                    <span className="text-emerald-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                      Internship Ready
                    </span>
                  </div>
                  <span className="text-[10px] text-[#71717A]">Python 3</span>
                </div>
              </div>

              {/* Floating badge matching reference */}
              <div className="absolute -bottom-4 -right-2 sm:-right-4 bg-white/95 backdrop-blur-md border border-[#E5E5DF] rounded-xl p-3 shadow-lg flex items-center gap-3 text-xs font-sans">
                <div className="w-8 h-8 rounded-lg bg-lime-100 flex items-center justify-center text-lime-800">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-[#121316]">General CSE Intern</div>
                  <div className="text-[11px] text-[#71717A]">{profile.location}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Focus Strip */}
        <div className="mt-16 sm:mt-24 pt-8 border-t border-[#EAEAE5]">
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#71717A] mb-4 font-semibold text-center sm:text-left">
            Core Skills &amp; Areas of Interest
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
            {coreFocusStrip.map((item) => (
              <div
                key={item.name}
                className="px-3 py-2 rounded-lg bg-[#FFFFFF] border border-[#E5E5DF] flex flex-col items-center sm:items-start justify-center hover:border-[#121316] transition-colors group"
              >
                <span className="text-xs font-semibold text-[#18181B] group-hover:text-neutral-950 font-sans">
                  {item.name}
                </span>
                <span className="text-[10px] font-mono text-[#8E8F94]">
                  {item.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
