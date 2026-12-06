import React, { useState, useEffect } from 'react';
import ianPortraitImg from './assets/images/ian_portrait_new_1786993391688.jpg';
import ianAuditImg from './assets/images/ian_inventory_audit_1786993408629.jpg';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Database,
  FileSearch,
  Globe,
  Key,
  Linkedin,
  Mail,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import {
  FORENSIC_SKILLS,
  ForensicSkillCategory,
  MARQUEE_TRACK_ONE,
  MARQUEE_TRACK_TWO,
  SKILL_GROUPS,
} from './data/portfolioData';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [hasKey, setHasKey] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [auditImgFailed, setAuditImgFailed] = useState(false);
  const [activeSkillCategory, setActiveSkillCategory] = useState<ForensicSkillCategory>('all');
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Sync dark class on document root
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Check Veo API Key status
  useEffect(() => {
    const checkKey = async () => {
      if ((window as any).aistudio?.hasSelectedApiKey) {
        const selected = await (window as any).aistudio.hasSelectedApiKey();
        setHasKey(selected);
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    if ((window as any).aistudio?.openSelectKey) {
      await (window as any).aistudio.openSelectKey();
      setHasKey(true);
    }
  };

  const animatePortrait = async () => {
    if (!hasKey) {
      handleSelectKey();
      return;
    }

    setIsGenerating(true);
    const messages = [
      'Analyzing facial features...',
      'Generating portrait motion...',
      'Rendering digital twin video...',
      'Applying cinematic lighting...',
      'Finalizing video stream...',
    ];

    let msgIndex = 0;
    const msgInterval = setInterval(() => {
      setLoadingMessage(messages[msgIndex]);
      msgIndex = (msgIndex + 1) % messages.length;
    }, 3000);

    try {
      const { GoogleGenAI } = await import('@google/genai');
      const ai = new GoogleGenAI({ apiKey: (process.env as any).API_KEY });

      const imgResponse = await fetch(ianPortraitImg);
      const blob = await imgResponse.blob();
      const base64Data = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
        reader.readAsDataURL(blob);
      });

      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-lite-generate-preview',
        prompt:
          'A professional, subtle animation of a young Black Kenyan man with short trimmed hair wearing a black v-neck sweater over a black collared shirt and black tie. He turns slightly toward the camera with a confident, warm smile. Subtle head movement, natural blinking, high-quality cinematic office lighting.',
        image: {
          imageBytes: base64Data,
          mimeType: 'image/jpeg',
        },
        config: {
          numberOfVideos: 1,
          resolution: '1080p',
          aspectRatio: '9:16',
        },
      });

      while (!operation.done) {
        await new Promise((resolve) => setTimeout(resolve, 5000));
        operation = await ai.operations.getVideosOperation({ operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const videoResponse = await fetch(downloadLink, {
          method: 'GET',
          headers: {
            'x-goog-api-key': (process.env as any).API_KEY,
          },
        });
        const videoBlob = await videoResponse.blob();
        setVideoUrl(URL.createObjectURL(videoBlob));
      }
    } catch (error) {
      console.error('Video generation failed:', error);
      if (error instanceof Error && error.message.includes('Requested entity was not found')) {
        setHasKey(false);
      }
    } finally {
      clearInterval(msgInterval);
      setIsGenerating(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('iankariri2@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const filteredForensicSkills =
    activeSkillCategory === 'all'
      ? FORENSIC_SKILLS
      : FORENSIC_SKILLS.filter((item) => item.category === activeSkillCategory);

  const skillIcons = [FileSearch, ShieldCheck, Database];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-brand-dark dark:text-slate-100 transition-colors duration-300">
      <Navbar isDark={isDark} toggleTheme={() => setIsDark((prev) => !prev)} />

      {/* Hero Section: Split Editorial Layout */}
      <section className="pt-28 sm:pt-36 pb-14 sm:pb-20 px-5 sm:px-6 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute top-20 left-1/2 -translate-x-1/2 w-[560px] h-[360px] bg-emerald-500/10 dark:bg-brand-primary/10 rounded-full blur-3xl -z-10 pointer-events-none"
        />

        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column: Forensic Accounting Narrative */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <h1
                className="font-display font-bold tracking-tight text-slate-950 dark:text-white leading-[1.08]"
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)', textWrap: 'balance' }}
              >
                Uncovering Financial Truth with <span className="text-gradient">Forensic Precision</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                Grounded in a B.Sc. in Accounting &amp; Finance with IT from Maseno University, the kasneb CPA qualification track, and analytical data training from Codecademy, Kariri Ian specializes in forensic financial investigation, fraud detection, audit trail reconstruction, and internal control assurance.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#forensic-skills"
                  className="group relative overflow-hidden inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-display font-bold text-sm bg-emerald-600 dark:bg-brand-primary text-white dark:text-slate-950 shadow-lg shadow-emerald-600/20 dark:shadow-brand-primary/20 hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap shrink-0"
                >
                  <span className="relative z-10">Explore Forensic Skills</span>
                  <ArrowRight size={16} className="relative z-10 transition-transform group-hover:translate-x-1" />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-blue-600 dark:from-emerald-300 dark:to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl font-display font-semibold text-sm border border-slate-300 dark:border-white/15 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors whitespace-nowrap shrink-0"
                >
                  Get in Touch
                </a>
              </div>
            </div>

            {/* Right Column: Portrait & Living Twin */}
            <div className="lg:col-span-5 flex">
              <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-200 dark:bg-brand-surface shadow-xl min-h-[380px] aspect-[3/4] lg:aspect-auto lg:h-full">
                {videoUrl ? (
                  <video
                    src={videoUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : portraitFailed ? (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-800 to-slate-950 text-white">
                    <span className="text-4xl font-display font-bold tracking-tight">KI</span>
                    <span className="text-sm text-slate-300 mt-2">Kariri Ian · Forensic Accounting</span>
                  </div>
                ) : (
                  <img
                    src={ianPortraitImg}
                    alt="Kariri Ian Portrait"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="w-full h-full object-cover object-top"
                  />
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 pt-16 flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-200">
                    <span>Kariri Ian</span>
                    <span className="text-emerald-300">Forensic Accountant · CPA Track</span>
                  </div>

                  {isGenerating ? (
                    <div className="w-full py-2.5 px-4 rounded-xl bg-black/70 backdrop-blur-md border border-white/15 flex items-center justify-center gap-2.5">
                      <div className="w-4 h-4 border-2 border-brand-primary border-t-transparent rounded-full animate-spin" />
                      <span className="text-xs text-emerald-300 font-mono">{loadingMessage}</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={animatePortrait}
                      className="w-full py-2.5 px-4 rounded-xl bg-white/95 dark:bg-brand-primary text-slate-950 font-display font-semibold text-xs flex items-center justify-center gap-2 hover:bg-emerald-400 transition-colors"
                    >
                      {hasKey ? <Play size={14} /> : <Key size={14} />}
                      <span>
                        {hasKey
                          ? videoUrl
                            ? 'Re-generate Living Portrait'
                            : 'Animate Portrait with Veo'
                          : 'Unlock Living Portrait'}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 3-Column Credential Strip Below Hero Split */}
          <div className="grid sm:grid-cols-3 gap-6 pt-8 border-t border-slate-200 dark:border-white/10">
            <div className="space-y-1">
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">University Degree</p>
              <p className="text-sm sm:text-base font-display font-bold text-slate-900 dark:text-white">
                B.Sc. Accounting &amp; Finance with IT
              </p>
              <p className="text-xs text-emerald-700 dark:text-emerald-400">Maseno University</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">Professional Qualification</p>
              <p className="text-sm sm:text-base font-display font-bold text-slate-900 dark:text-white">
                Certified Public Accountant (CPA)
              </p>
              <p className="text-xs text-blue-700 dark:text-blue-400">kasneb Qualification Track</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400">Analytical &amp; Data Foundation</p>
              <p className="text-sm sm:text-base font-display font-bold text-slate-900 dark:text-white">
                Financial Data &amp; Query Tooling
              </p>
              <p className="text-xs text-emerald-700 dark:text-emerald-400">Codecademy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Dual-Track Competency Marquee Divider */}
      <div
        aria-hidden="true"
        className="relative py-6 border-y border-slate-200 dark:border-white/10 bg-white/60 dark:bg-brand-surface/50 overflow-hidden"
      >
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none bg-gradient-to-r from-slate-50 dark:from-brand-dark to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none bg-gradient-to-l from-slate-50 dark:from-brand-dark to-transparent" />

        <div className="flex overflow-hidden mb-2.5">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...MARQUEE_TRACK_ONE, ...MARQUEE_TRACK_ONE].map((item, idx) => (
              <span
                key={`t1-${idx}`}
                className="inline-flex items-center gap-4 px-4 text-xs font-mono uppercase tracking-[0.16em] text-slate-700 dark:text-slate-300"
              >
                <span>{item}</span>
                <span className="text-emerald-600 dark:text-brand-primary">·</span>
              </span>
            ))}
          </div>
        </div>

        <div className="flex overflow-hidden">
          <div className="flex animate-marquee-reverse whitespace-nowrap">
            {[...MARQUEE_TRACK_TWO, ...MARQUEE_TRACK_TWO].map((item, idx) => (
              <span
                key={`t2-${idx}`}
                className="inline-flex items-center gap-4 px-4 text-xs font-mono uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400"
              >
                <span>{item}</span>
                <span className="text-blue-600 dark:text-blue-400">·</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* About & Forensic Background Section */}
      <section id="about" className="py-20 px-5 sm:px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-mono text-emerald-700 dark:text-brand-primary">
              Forensic Background
            </p>
            <h2
              className="text-3xl sm:text-4xl font-display font-bold text-slate-950 dark:text-white leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Where Forensic Accounting Meets Digital Investigation
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-slate-600 dark:text-slate-300 text-base leading-relaxed">
            <p>
              Trained in Accounting &amp; Finance with Information Technology at Maseno University and advancing through the Certified Public Accountant (CPA) track with kasneb, I approach financial records with an investigator&apos;s discipline—examining every ledger entry, reconciliation gap, and control exception for objective evidence.
            </p>
            <p className="text-slate-500 dark:text-slate-400">
              Supplemented by programmatic data skills from Codecademy, I move beyond manual spot-checks to interrogate full transaction populations across ERPs, bank feeds, and M-Pesa statements—surfacing irregularities, quantifying exposure, and strengthening institutional controls.
            </p>
          </div>
        </div>
      </section>

      {/* Field & Operational Audit Showcase */}
      <section
        id="leadership"
        className="py-20 px-5 sm:px-6 border-t border-slate-200 dark:border-white/10 bg-white dark:bg-brand-surface/40"
      >
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-mono text-emerald-700 dark:text-brand-primary">
              Field Verification &amp; Physical Assurance
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-950 dark:text-white">
              Kariri Ian in Action
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              Conducting on-site physical stock counts, shrinkage investigations, and ledger-to-warehouse reconciliations to validate reported balances.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-brand-surface grid lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative min-h-[300px]">
              {auditImgFailed ? (
                <div className="w-full h-full flex items-center justify-center bg-slate-900 text-slate-200 p-8 font-display">
                  Kariri Ian — Forensic Inventory Verification
                </div>
              ) : (
                <img
                  src={ianAuditImg}
                  alt="Kariri Ian conducting an operational inventory audit"
                  referrerPolicy="no-referrer"
                  onError={() => setAuditImgFailed(true)}
                  className="w-full h-full object-cover max-h-[460px]"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex items-end p-6">
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-300">
                  <span>Field Audit</span>
                  <span aria-hidden="true">·</span>
                  <span>Inventory Verification &amp; Shrinkage Controls</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <h3 className="text-2xl font-display font-bold text-slate-950 dark:text-white">
                  Asset Verification &amp; Internal Controls
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  Kariri Ian connects physical inspection directly with accounting evidence—verifying warehouse stock movements, investigating unexplained variances, and safeguarding balance-sheet integrity.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-white/10 text-xs sm:text-sm font-mono text-slate-700 dark:text-slate-200">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 size={15} className="text-emerald-600 dark:text-brand-primary shrink-0" />
                  <span>Physical Inventory &amp; Shrinkage Investigation</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 size={15} className="text-emerald-600 dark:text-brand-primary shrink-0" />
                  <span>Cut-Off &amp; Receiving-Log Reconciliation</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 size={15} className="text-emerald-600 dark:text-brand-primary shrink-0" />
                  <span>Internal Controls &amp; Segregation of Duties</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 size={15} className="text-emerald-600 dark:text-brand-primary shrink-0" />
                  <span>Documented Forensic Audit Trails</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Forensic Accountants Skills Section (Replaces Featured Systems) */}
      <section
        id="forensic-skills"
        className="py-20 px-5 sm:px-6 border-t border-slate-200 dark:border-white/10"
      >
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-mono text-emerald-700 dark:text-brand-primary">
                Academic &amp; Professional Foundation
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-950 dark:text-white">
                Forensic Accountant Skills
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
                Core investigative competencies directly backed by B.Sc. Accounting &amp; Finance with IT coursework, CPA assurance standards, and digital ledger analytics.
              </p>
            </div>

            {/* Functional Segmented Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter forensic accounting skills"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/10 self-start md:self-auto"
            >
              {(
                [
                  { id: 'all', label: 'All Competencies' },
                  { id: 'investigation', label: 'Fraud & Litigation' },
                  { id: 'digital', label: 'Digital Forensics' },
                  { id: 'compliance', label: 'Controls & Tax' },
                ] as const
              ).map((tab) => {
                const active = activeSkillCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSkillCategory(tab.id)}
                    className={`px-3.5 py-2 text-xs font-display font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white dark:bg-slate-800 text-slate-950 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {filteredForensicSkills.map((skill) => (
              <article
                key={skill.id}
                className="p-7 sm:p-8 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-brand-surface/75 flex flex-col justify-between gap-6 transition-colors hover:border-emerald-500/45"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-emerald-700 dark:text-emerald-400">
                    <span>{skill.pillarLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-slate-500 dark:text-slate-400">{skill.academicBacking}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-950 dark:text-white">
                    {skill.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                    {skill.description}
                  </p>
                </div>

                <ul className="pt-4 border-t border-slate-200 dark:border-white/10 space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                  {skill.techniques.map((technique) => (
                    <li key={technique} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={15}
                        className="text-emerald-600 dark:text-brand-primary shrink-0 mt-0.5"
                      />
                      <span>{technique}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities / Technical & Financial Toolkit */}
      <section
        id="skills"
        className="py-20 px-5 sm:px-6 border-t border-slate-200 dark:border-white/10 bg-white dark:bg-brand-surface/35"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-mono text-emerald-700 dark:text-brand-primary">Capabilities</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-950 dark:text-white">
              Accounting, Audit &amp; Analytical Toolkit
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {SKILL_GROUPS.map((group, idx) => {
              const Icon = skillIcons[idx];
              return (
                <div
                  key={group.id}
                  className="p-7 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-brand-surface/80 space-y-5 transition-colors hover:border-emerald-500/40"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-brand-primary flex items-center justify-center">
                      <Icon size={22} />
                    </div>
                    <span className="text-xs font-mono text-slate-400 tabular-nums">0{idx + 1}</span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-xl font-display font-bold text-slate-950 dark:text-white">
                      {group.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">{group.subtitle}</p>
                  </div>

                  <ul className="space-y-2.5 pt-3 border-t border-slate-200 dark:border-white/10 text-sm text-slate-600 dark:text-slate-300">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-emerald-600 dark:text-brand-primary mt-0.5" aria-hidden="true">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vision Statement */}
      <section id="vision" className="py-20 px-5 sm:px-6 border-t border-slate-200 dark:border-white/10">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <Globe size={32} className="text-emerald-600 dark:text-brand-primary mx-auto" />
          <h2 className="text-3xl font-display font-bold text-slate-950 dark:text-white">
            Vision &amp; Philosophy
          </h2>
          <blockquote
            className="text-slate-700 dark:text-slate-200 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto font-display"
            style={{ textWrap: 'balance' }}
          >
            &ldquo;Financial integrity depends on evidence that can withstand scrutiny. By pairing disciplined forensic accounting standards with modern data interrogation, we protect institutional trust and uncover clarity in every ledger.&rdquo;
          </blockquote>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">— Kariri Ian</p>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-5 sm:px-6 border-t border-slate-200 dark:border-white/10 bg-white dark:bg-brand-surface/50"
      >
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-2">
            <p className="text-xs font-mono text-emerald-700 dark:text-brand-primary">Connect</p>
            <h2 className="text-3xl font-display font-bold text-slate-950 dark:text-white">
              Let&apos;s Connect
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Open to roles in Forensic Accounting, Fraud Examination, Internal Audit, and Financial Assurance.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-brand-surface flex items-center justify-between gap-4">
              <a href="mailto:iankariri2@gmail.com" className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-brand-primary flex items-center justify-center shrink-0">
                  <Mail size={22} />
                </div>
                <div className="min-w-0">
                  <span className="text-slate-500 dark:text-slate-400 text-xs block">Email Directly</span>
                  <span className="text-slate-950 dark:text-white font-display font-bold text-sm truncate block">
                    iankariri2@gmail.com
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="min-w-[40px] min-h-[40px] px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-mono text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-white/10 flex items-center gap-1.5 transition-colors shrink-0"
              >
                {copiedEmail ? (
                  <Check size={14} className="text-emerald-600 dark:text-brand-primary" />
                ) : (
                  <Copy size={14} />
                )}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <a
              href="https://linkedin.com/in/ian-kariri"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-brand-surface flex items-center justify-between gap-4 hover:border-blue-500/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-700 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <Linkedin size={22} />
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400 text-xs block">LinkedIn Profile</span>
                  <span className="text-slate-950 dark:text-white font-display font-bold text-sm">
                    Kariri Ian
                  </span>
                </div>
              </div>
              <ArrowUpRight size={18} className="text-slate-400 shrink-0" />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-5 sm:px-6 border-t border-slate-200 dark:border-white/10 text-center text-xs text-slate-500 dark:text-slate-400 font-mono space-y-1.5">
        <p className="text-slate-800 dark:text-slate-200 font-display font-bold tracking-tight text-sm">
          KARIRI <span className="text-emerald-600 dark:text-brand-primary">IAN</span>
        </p>
        <p>© {new Date().getFullYear()} SmartSoftware Solutions. All rights reserved.</p>
        <p className="text-[11px] text-slate-500">
          Kariri Ian — Forensic Accounting &amp; Financial Investigation Professional
        </p>
      </footer>
    </div>
  );
}
