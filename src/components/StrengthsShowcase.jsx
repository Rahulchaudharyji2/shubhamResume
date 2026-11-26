import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BookOpen,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Layers,
  Play,
  RefreshCw,
  ShieldCheck,
  Terminal,
  Users,
} from 'lucide-react';
import { educationList, strengthsList } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

function ReadinessConsolePreview() {
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(0);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const runCheck = () => {
    if (running) return;
    clearTimers();
    setRunning(true);
    setStep(1);
    const t1 = setTimeout(() => setStep(2), 650);
    const t2 = setTimeout(() => setStep(3), 1300);
    const t3 = setTimeout(() => {
      setStep(0);
      setRunning(false);
    }, 2300);
    timersRef.current = [t1, t2, t3];
  };

  return (
    <div className="w-full bg-[#18181B] text-slate-200 border border-[#27272A] rounded-xl overflow-hidden shadow-xs text-xs font-mono select-none">
      <div className="bg-[#121214] px-4 py-2.5 border-b border-[#27272A] flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#3F3F46]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#3F3F46]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#3F3F46]" />
          <span className="ml-2 text-[11px] text-[#A1A1AA]">
            internship-readiness / evaluate.py
          </span>
        </div>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] bg-emerald-950/70 text-emerald-400 border border-emerald-800">
          <ShieldCheck className="w-3 h-3 text-emerald-400" />
          CSE Candidate
        </span>
      </div>

      <div className="p-4 bg-[#141416] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#52525B_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

        <div className="flex items-center justify-between mb-4 relative z-10">
          <div className="flex items-center gap-2">
            <span className="text-[#A1A1AA] text-[11px]">Profile:</span>
            <span className="text-white font-semibold text-[11px] bg-[#27272A] px-2 py-0.5 rounded">
              Shubham-CSE-Intern
            </span>
          </div>
          <button
            type="button"
            onClick={runCheck}
            disabled={running}
            className="flex items-center gap-1.5 px-3 py-1 rounded bg-lime-500 hover:bg-lime-400 text-neutral-950 font-sans font-semibold text-[11px] transition-all disabled:opacity-50 cursor-pointer"
          >
            {running ? (
              <RefreshCw className="w-3 h-3 animate-spin" />
            ) : (
              <Play className="w-3 h-3" />
            )}
            {running ? 'Checking...' : 'Run Check'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 relative z-10">
          <div
            className={`p-3 rounded-lg border transition-all ${
              step === 1
                ? 'border-lime-500 bg-[#1E241E] shadow-sm shadow-lime-500/20'
                : 'border-[#2E2E33] bg-[#1C1C20]'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] text-lime-400 font-semibold flex items-center gap-1">
                <Terminal className="w-3 h-3" />
                01. LANGUAGE
              </span>
              {step > 1 && <CheckCircle2 className="w-3.5 h-3.5 text-lime-400" />}
            </div>
            <div className="text-white text-[11px] font-semibold font-sans mb-1">
              Python Programming
            </div>
            <div className="text-[10px] text-[#A1A1AA] space-y-0.5">
              <div>lang = &quot;Python&quot;</div>
              <div className="text-emerald-400/90">✓ Core syntax &amp; logic</div>
            </div>
          </div>

          <div
            className={`p-3 rounded-lg border transition-all ${
              step === 2
                ? 'border-cyan-400 bg-[#182326] shadow-sm shadow-cyan-400/20'
                : 'border-[#2E2E33] bg-[#1C1C20]'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] text-cyan-400 font-semibold flex items-center gap-1">
                <Cpu className="w-3 h-3" />
                02. MINDSET
              </span>
              {step > 2 && <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />}
            </div>
            <div className="text-white text-[11px] font-semibold font-sans mb-1">
              Problem Solving
            </div>
            <div className="text-[10px] text-[#A1A1AA] space-y-0.5">
              <div>adaptability: high</div>
              <div className="text-cyan-400/90">✓ Fast learner</div>
            </div>
          </div>

          <div
            className={`p-3 rounded-lg border transition-all ${
              step === 3
                ? 'border-violet-400 bg-[#221B2B] shadow-sm shadow-violet-400/20'
                : 'border-[#2E2E33] bg-[#1C1C20]'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] text-violet-400 font-semibold flex items-center gap-1">
                <Users className="w-3 h-3" />
                03. TEAMWORK
              </span>
              {step === 3 && <CheckCircle2 className="w-3.5 h-3.5 text-violet-400" />}
            </div>
            <div className="text-white text-[11px] font-semibold font-sans mb-1">
              Peer Collaboration
            </div>
            <div className="text-[10px] text-[#A1A1AA] space-y-0.5">
              <div>mode: solo | team</div>
              <div className="text-violet-400/90">✓ Ready to contribute</div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-2 bg-[#101012] border-t border-[#27272A] flex items-center justify-between text-[11px] text-[#A1A1AA]">
        <div className="flex items-center gap-2 truncate">
          <span className="text-lime-400 font-bold">$</span>
          <span className="truncate">
            {running
              ? `[step-${step}] Verifying internship readiness profile...`
              : 'Status: Ready · Open to General CSE Internship opportunities'}
          </span>
        </div>
        <span className="text-[10px] text-[#71717A] shrink-0 font-mono">
          DSEU · B.Tech
        </span>
      </div>
    </div>
  );
}

function AcademicPathPreview() {
  const [filter, setFilter] = useState('All');
  const tabs = ['All', 'University', 'School'];

  const filtered =
    filter === 'All'
      ? educationList
      : filter === 'University'
        ? educationList.filter((item) => item.institution.includes('DSEU'))
        : educationList.filter((item) => !item.institution.includes('DSEU'));

  return (
    <div className="w-full bg-[#FAFAFA] border border-[#E5E5DF] rounded-xl overflow-hidden shadow-xs text-xs font-sans select-none">
      <div className="bg-[#F0F0EB] px-4 py-2.5 border-b border-[#E5E5DF] flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] border border-[#E0443E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] border border-[#DEA123]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F] border border-[#1AAB29]" />
          <span className="ml-2 font-mono text-[11px] text-[#71717A]">
            academic-record / dseu-profile
          </span>
        </div>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-200">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          verified record
        </span>
      </div>

      <div className="p-4 bg-white border-b border-[#EAEAE5] flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#121316] flex items-center justify-center text-white font-bold text-xs">
            S
          </div>
          <div>
            <div className="font-bold text-[#121316] text-sm leading-none tracking-tight">
              Academic Progression
            </div>
            <span className="text-[10px] text-[#787880]">
              Diploma to B.Tech CSE
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-lime-50 text-lime-900 border border-lime-200 px-2.5 py-1 rounded-lg font-mono font-medium text-[11px]">
          <GraduationCap className="w-3.5 h-3.5 text-lime-700" />
          <span>{filtered.length} milestones</span>
        </div>
      </div>

      <div className="px-4 py-2 bg-[#F9F9F7] border-b border-[#EAEAE5] flex items-center gap-1.5">
        <Layers className="w-3 h-3 text-[#8A8B92] mr-1 shrink-0" />
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
              filter === tab
                ? 'bg-[#121316] text-white shadow-xs'
                : 'bg-white text-[#52525B] border border-[#E5E5DF] hover:border-[#121316]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="p-4 bg-white grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filtered.map((item) => (
          <div
            key={item.degree}
            className="p-3 rounded-lg border border-[#E5E5DF] bg-[#FCFCFB] hover:border-lime-600/40 hover:bg-white transition-all"
          >
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <span className="text-[9px] px-1.5 py-0.5 rounded font-mono font-medium bg-lime-100 text-lime-900">
                {item.scoreLabel}
              </span>
              <span className="text-[10px] text-[#71717A] font-mono">
                {item.period}
              </span>
            </div>
            <div className="font-semibold text-[#18181B] text-[12px] mb-0.5">
              {item.degree}
            </div>
            <div className="text-[10px] text-[#71717A] leading-snug">
              {item.institution}
            </div>
          </div>
        ))}
      </div>

      <div className="px-4 py-2 bg-[#F6F6F2] border-t border-[#E5E5DF] flex items-center justify-between text-[11px] text-[#71717A]">
        <span className="flex items-center gap-1.5">
          <BookOpen className="w-3 h-3 text-lime-700" />
          Delhi Skill and Entrepreneurship University (DSEU)
        </span>
        <span className="font-mono text-[10px] text-emerald-700 font-medium">
          Delhi, India
        </span>
      </div>
    </div>
  );
}

export default function StrengthsShowcase() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="strengths"
      className="py-20 sm:py-28 border-t border-[#EAEAE5] scroll-mt-16 bg-[#FAFAF8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="STRENGTHS & HIGHLIGHTS"
          title="Core Strengths."
          subtitle="How I approach learning, coding, and teamwork."
          description="Grounded in my B.Tech Computer Science & Engineering coursework, Python practice, and prior engineering diploma."
        />

        <div className="space-y-12 sm:space-y-16">
          {/* Card 1: Strengths + Interactive Readiness Console */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
          >
            <article className="p-6 sm:p-8 lg:p-10 rounded-2xl bg-[#FFFFFF] border border-[#E8E8E2] shadow-xs hover:border-[#D1D1C7] transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-mono text-sm font-bold text-lime-600 bg-lime-50 px-2 py-0.5 rounded border border-lime-200">
                        /01
                      </span>
                      <span className="text-[11px] font-mono tracking-wider text-[#71717A] uppercase font-semibold">
                        ACADEMIC &amp; PROFESSIONAL STRENGTHS
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#121316]">
                      Ready to Learn &amp; Solve
                    </h3>
                    <p className="text-sm font-medium text-[#71717A] mt-1 mb-4">
                      Practical Mindset · Collaboration · Adaptability
                    </p>
                    <ul className="space-y-2.5 mb-6">
                      {strengthsList.map((item) => (
                        <li
                          key={item.id}
                          className="text-xs sm:text-sm text-[#47484F] flex items-start gap-2.5 leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-lime-500 mt-2 shrink-0" />
                          <span>{item.summary}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#EDEDE8]">
                    {['Python', 'Problem Solving', 'Teamwork', 'B.Tech CSE'].map(
                      (tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-[#F1F1ED] text-[#27272A] border border-[#E2E2DC]"
                        >
                          {tech}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <ReadinessConsolePreview />
                </div>
              </div>
            </article>
          </motion.div>

          {/* Card 2: Engineering Background + Interactive Academic Explorer */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <article className="p-6 sm:p-8 lg:p-10 rounded-2xl bg-[#FFFFFF] border border-[#E8E8E2] shadow-xs hover:border-[#D1D1C7] transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-5 flex flex-col justify-between lg:order-2">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-mono text-sm font-bold text-lime-600 bg-lime-50 px-2 py-0.5 rounded border border-lime-200">
                        /02
                      </span>
                      <span className="text-[11px] font-mono tracking-wider text-[#71717A] uppercase font-semibold">
                        DUAL ENGINEERING FOUNDATION
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#121316]">
                      From Mechanical to CSE
                    </h3>
                    <p className="text-sm font-medium text-[#71717A] mt-1 mb-4">
                      DSEU Diploma (7.00 CGPA) → B.Tech CSE (2027)
                    </p>
                    <p className="text-sm sm:text-base text-[#47484F] leading-relaxed mb-4">
                      After completing a Diploma in Mechanical Engineering at DSEU with a
                      7.00 CGPA, I pursued B.Tech in Computer Science &amp; Engineering to
                      build a career in software development and emerging technologies.
                    </p>
                    <div className="p-3.5 rounded-xl bg-[#F8F8F5] border border-[#EAEAE5] mb-5">
                      <div className="text-[11px] font-mono uppercase tracking-wider font-semibold text-[#52525B] mb-1">
                        What This Brings to an Internship
                      </div>
                      <p className="text-xs sm:text-sm text-[#47484F] leading-relaxed">
                        Structured engineering discipline combined with strong motivation
                        to master software tools, Python programming, and real-world team
                        workflows.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#EDEDE8]">
                    {[
                      'DSEU',
                      'B.Tech CSE (6.11 CGPA)',
                      'Diploma Mech (7.00 CGPA)',
                      'ATS-Ready',
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-[#F1F1ED] text-[#27272A] border border-[#E2E2DC]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7 lg:order-1">
                  <AcademicPathPreview />
                </div>
              </div>
            </article>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
