import React, { useState, useEffect } from 'react';
import ianPortraitImg from './assets/images/ian_portrait_new_1786993391688.jpg';
import ianAuditImg from './assets/images/ian_inventory_audit_1786993408629.jpg';
import { 
  Briefcase, 
  Code, 
  Cpu, 
  Database, 
  FileText, 
  Globe, 
  GraduationCap, 
  Layers, 
  Linkedin, 
  Mail, 
  Sparkles, 
  Terminal, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight,
  Menu,
  X,
  Play,
  Key
} from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [hasKey, setHasKey] = useState(false);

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
      "Analyzing facial features...",
      "Generating portrait motion...",
      "Rendering digital twin video...",
      "Applying cinematic lighting...",
      "Finalizing video stream..."
    ];
    
    let msgIndex = 0;
    const msgInterval = setInterval(() => {
      setLoadingMessage(messages[msgIndex]);
      msgIndex = (msgIndex + 1) % messages.length;
    }, 3000);

    try {
      const { GoogleGenAI } = await import("@google/genai");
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
        prompt: 'A professional, subtle animation of a young Black Kenyan man with short trimmed hair wearing a black v-neck sweater over a black collared shirt and black tie. He turns slightly toward the camera with a confident, warm smile. Subtle head movement, natural blinking, high-quality cinematic office lighting.',
        image: {
          imageBytes: base64Data,
          mimeType: 'image/jpeg',
        },
        config: {
          numberOfVideos: 1,
          resolution: '1080p',
          aspectRatio: '9:16'
        }
      });

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 5000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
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
      console.error("Video generation failed:", error);
      if (error instanceof Error && error.message.includes("Requested entity was not found")) {
        setHasKey(false);
      }
    } finally {
      clearInterval(msgInterval);
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white font-sans selection:bg-brand-primary/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <a href="#" className="text-xl font-display font-bold tracking-tight text-white flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-brand-primary text-black flex items-center justify-center font-black text-sm">
              IK
            </span>
            Ian Kariri
          </a>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#about" className="hover:text-brand-primary transition">About</a>
            <a href="#leadership" className="hover:text-brand-primary transition">Executive Audit</a>
            <a href="#skills" className="hover:text-brand-primary transition">Skills</a>
            <a href="#projects" className="hover:text-brand-primary transition">Projects</a>
            <a href="#vision" className="hover:text-brand-primary transition">Vision</a>
            <a href="#contact" className="hover:text-brand-primary transition">Contact</a>
            <a href="#contact" className="btn-primary text-xs py-2 px-4">Hire Ian</a>
          </div>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden text-gray-300 hover:text-white"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 px-2 flex flex-col gap-3 font-medium text-gray-300 border-t border-white/10 mt-4">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-primary">About</a>
            <a href="#leadership" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-primary">Executive Audit</a>
            <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-primary">Skills</a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-primary">Projects</a>
            <a href="#vision" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-primary">Vision</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-brand-primary">Contact</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-36 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-brand-primary/30 text-brand-primary text-xs font-mono">
            <Sparkles size={14} />
            <span>Finance-Tech Innovator & Software Developer</span>
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-display font-bold tracking-tight text-white leading-tight">
            Building Intelligent <span className="text-gradient">Financial Systems</span> for Modern Enterprise
          </h1>

          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Combining rigorous Accounting & Finance expertise from Maseno University and programming foundation from Codecademy with modern Information Technology to construct high-throughput financial software, credit models, and ERP solutions.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <a href="#projects" className="btn-primary flex items-center gap-2">
              <span>View Projects</span>
              <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn-secondary">
              Get in Touch
            </a>
          </div>

          <div className="pt-8 flex flex-wrap justify-center gap-6 text-xs text-gray-400 font-mono">
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-brand-primary" /> Accounting & Finance Degree</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-brand-primary" /> CPA Candidate</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-brand-primary" /> IT & Software Architecture</span>
          </div>
        </div>
      </section>

      {/* Executive Leadership & Operational Audit Showcase Section */}
      <section id="leadership" className="py-16 px-6 border-t border-white/10 bg-brand-surface/60">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="text-brand-primary font-mono text-xs uppercase tracking-wider">Field & Executive Audit Excellence</span>
            <h2 className="text-3xl font-display font-bold text-white">Ian Kariri in Action</h2>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">
              Bridging on-the-ground operational stock audits, ERP inventory reconciliations, and financial control frameworks.
            </p>
          </div>

          <div className="glass rounded-2xl overflow-hidden border border-white/10 grid lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 relative group">
              <img 
                src={ianAuditImg} 
                alt="Ian Kariri conducting an operational inventory audit" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover max-h-[440px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                <span className="text-xs font-mono text-emerald-400 bg-black/60 px-3 py-1 rounded-full border border-emerald-500/30">
                  Operational Audit • ERP Inventory & Internal Controls
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 p-8 space-y-4">
              <h3 className="text-2xl font-display font-bold text-white">Operational Audit & Financial Systems</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Ian Kariri applies practical financial rigor to supply chains, inventory verification, and automated ERP reconciliation—connecting physical asset management directly with ledger integrity.
              </p>

              <div className="space-y-2 font-mono text-xs text-gray-300 pt-2 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-brand-primary shrink-0" />
                  <span>Physical Inventory & Stock Auditing</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-brand-primary shrink-0" />
                  <span>Automated ERP & Ledger Reconciliation</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-brand-primary shrink-0" />
                  <span>Internal Controls & Process Integrity</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-brand-primary shrink-0" />
                  <span>Supply Chain Financial Governance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section with Living Portrait */}
      <section id="about" className="py-20 px-6 border-t border-white/10 bg-brand-surface/40">
        <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5 relative group">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-brand-surface shadow-2xl aspect-[3/4]">
              {videoUrl ? (
                <video 
                  src={videoUrl} 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  className="w-full h-full object-cover"
                />
              ) : (
                <img 
                  src={ianPortraitImg} 
                  alt="Ian Kariri Portrait" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              )}

              {/* AI Living Portrait Controls */}
              <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md p-3 rounded-xl border border-white/10 text-center space-y-2">
                {isGenerating ? (
                  <div className="space-y-1">
                    <div className="w-4 h-4 border-2 border-brand-primary border-t-transparent rounded-full animate-spin mx-auto" />
                    <p className="text-xs text-brand-primary font-mono">{loadingMessage}</p>
                  </div>
                ) : (
                  <button 
                    onClick={animatePortrait}
                    className="w-full py-2 px-3 bg-brand-primary text-black font-semibold rounded-lg text-xs flex items-center justify-center gap-1.5 hover:bg-emerald-400 transition"
                  >
                    {hasKey ? <Play size={14} /> : <Key size={14} />}
                    <span>{hasKey ? (videoUrl ? "Re-generate Living Portrait" : "Animate Portrait with Veo") : "Unlock Living Portrait"}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="md:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-brand-primary font-mono text-xs uppercase tracking-wider">About Ian Kariri</span>
              <h2 className="text-3xl font-display font-bold text-white">
                The Intersection of Financial Rigor and Modern Code
              </h2>
            </div>

            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              I am a Finance and Information Technology professional trained at Maseno University and Codecademy. My work bridges the gap between traditional accounting standards (IFRS, GAAP, Auditing) and cutting-edge software architecture.
            </p>

            <p className="text-gray-400 leading-relaxed text-sm">
              Whether optimizing General Ledger API streams for Oracle Financials Cloud, constructing alternative credit scoring models for unbanked borrowers, or engineering automated reconciliation engines, I focus on system reliability, auditability, and business outcome.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-white/10 font-mono text-xs">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-gray-400 block text-[10px]">UNIVERSITY DEGREE</span>
                <span className="text-white font-bold block mt-1">B.Sc. Accounting & Finance with IT</span>
                <span className="text-brand-primary block text-[11px] mt-0.5">Maseno University</span>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-gray-400 block text-[10px]">SOFTWARE DEVELOPMENT</span>
                <span className="text-white font-bold block mt-1">Software Development</span>
                <span className="text-emerald-400 block text-[11px] mt-0.5">Codecademy</span>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-gray-400 block text-[10px]">CERTIFICATION</span>
                <span className="text-white font-bold block mt-1">Certified Public Accountant (CPA)</span>
                <span className="text-brand-secondary block text-[11px] mt-0.5">kasneb Qualification Track</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Matrix */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-brand-primary font-mono text-xs uppercase tracking-wider">Capabilities</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">Technical & Financial Expertise</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Financial Accounting */}
            <div className="glass p-6 rounded-2xl border border-white/10 space-y-4">
              <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary">
                <TrendingUp size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">Finance & Accounting</h3>
              <ul className="space-y-2 text-sm text-gray-300 font-mono">
                <li className="flex items-center gap-2"><span>•</span> Financial Reporting & Analysis</li>
                <li className="flex items-center gap-2"><span>•</span> Management Accounting & Costing</li>
                <li className="flex items-center gap-2"><span>•</span> Auditing & ISA Compliance</li>
                <li className="flex items-center gap-2"><span>•</span> Taxation & KRA eTIMS</li>
              </ul>
            </div>

            {/* Software Engineering */}
            <div className="glass p-6 rounded-2xl border border-white/10 space-y-4">
              <div className="w-12 h-12 bg-brand-secondary/10 rounded-xl flex items-center justify-center text-brand-secondary">
                <Terminal size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">Software & IT</h3>
              <ul className="space-y-2 text-sm text-gray-300 font-mono">
                <li className="flex items-center gap-2"><span>•</span> Oracle Financials Cloud ERP</li>
                <li className="flex items-center gap-2"><span>•</span> SQL & Relational Databases</li>
                <li className="flex items-center gap-2"><span>•</span> Python for Financial Analytics</li>
                <li className="flex items-center gap-2"><span>•</span> M-Pesa Daraja Payment APIs</li>
              </ul>
            </div>

            {/* Tools & Analytics */}
            <div className="glass p-6 rounded-2xl border border-white/10 space-y-4">
              <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-purple-400">
                <Cpu size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">Modeling & Tools</h3>
              <ul className="space-y-2 text-sm text-gray-300 font-mono">
                <li className="flex items-center gap-2"><span>•</span> Advanced Excel (VBA / Power Pivot)</li>
                <li className="flex items-center gap-2"><span>•</span> Power BI Dashboard Design</li>
                <li className="flex items-center gap-2"><span>•</span> Git Version Control</li>
                <li className="flex items-center gap-2"><span>•</span> Web Application Interfaces</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-20 px-6 border-t border-white/10 bg-brand-surface/30">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-brand-primary font-mono text-xs uppercase tracking-wider">Portfolio</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">Key Systems & Projects</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <div className="glass p-6 rounded-2xl border border-white/10 space-y-4">
              <span className="text-xs font-mono text-brand-primary bg-brand-primary/10 px-2.5 py-1 rounded">ERP API</span>
              <h3 className="text-xl font-bold text-white">Oracle Financials: ERP Query Transformer</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Modern responsive query layer built over Oracle Financials Cloud REST APIs. Converts heavy General Ledger queries into real-time streaming feeds for executive dashboards.
              </p>
            </div>

            {/* Project 2 */}
            <div className="glass p-6 rounded-2xl border border-white/10 space-y-4">
              <span className="text-xs font-mono text-brand-secondary bg-brand-secondary/10 px-2.5 py-1 rounded">FINTECH / RISK</span>
              <h3 className="text-xl font-bold text-white">CrediPulse: Alternative Credit Scoring Engine</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Alternative credit scoring algorithm using M-Pesa mobile statement frequency and utility payment records to evaluate unbanked borrowers in emerging markets.
              </p>
            </div>

            {/* Project 3 */}
            <div className="glass p-6 rounded-2xl border border-white/10 space-y-4">
              <span className="text-xs font-mono text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded">AUDIT / REGTECH</span>
              <h3 className="text-xl font-bold text-white">AuditFlow: Bank Reconciliation Engine</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Automated reconciliation algorithm matching external bank feeds with general ledger transaction records, highlighting discrepancies and potential fraud instantly.
              </p>
            </div>

            {/* Project 4 */}
            <div className="glass p-6 rounded-2xl border border-white/10 space-y-4">
              <span className="text-xs font-mono text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded">SYSTEM IT</span>
              <h3 className="text-xl font-bold text-white">Maseno University Student Finance Hub</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Comprehensive student financial management portal enabling students to track academic fees, calculate bursary eligibility, and verify disbursement receipts securely.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Statement */}
      <section id="vision" className="py-20 px-6 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <Globe size={36} className="text-brand-primary mx-auto" />
          <h2 className="text-3xl font-display font-bold text-white">Vision & Philosophy</h2>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            "The future of finance isn't just digital—it's inclusive, automated, and intelligent. By uniting strict financial accounting standards with software development, we build systems that scale trust."
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 border-t border-white/10 bg-brand-surface/50">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <span className="text-brand-primary font-mono text-xs uppercase tracking-wider">Connect</span>
            <h2 className="text-3xl font-display font-bold text-white">Let's Connect</h2>
            <p className="text-gray-400 text-sm">Open to roles in Fintech, Financial IT Systems, and ERP consulting.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <a 
              href="mailto:iankariri2@gmail.com" 
              className="glass p-6 rounded-2xl border border-white/10 flex items-center gap-4 hover:border-brand-primary/50 transition"
            >
              <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary">
                <Mail size={22} />
              </div>
              <div>
                <span className="text-gray-400 text-xs block">Email Directly</span>
                <span className="text-white font-bold text-sm">iankariri2@gmail.com</span>
              </div>
            </a>

            <a 
              href="https://linkedin.com/in/ian-kariri" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="glass p-6 rounded-2xl border border-white/10 flex items-center gap-4 hover:border-brand-secondary/50 transition"
            >
              <div className="w-12 h-12 bg-brand-secondary/10 rounded-xl flex items-center justify-center text-brand-secondary">
                <Linkedin size={22} />
              </div>
              <div>
                <span className="text-gray-400 text-xs block">LinkedIn Profile</span>
                <span className="text-white font-bold text-sm">Ian Kariri</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/10 text-center text-xs text-gray-500 font-mono space-y-1">
        <p>© {new Date().getFullYear()} SmartSoftware Solutions. All rights reserved.</p>
        <p className="text-[11px] text-gray-600">Ian Kariri — Finance & Information Technology Professional</p>
      </footer>
    </div>
  );
}
