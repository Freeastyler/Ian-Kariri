import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code, 
  BarChart3, 
  Cpu, 
  Globe, 
  ChevronDown,
  Menu,
  X,
  Database,
  Layout,
  Smartphone,
  CheckCircle2
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Vision', href: '#vision' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-display font-bold tracking-tighter"
        >
          FIN<span className="text-brand-primary">TECH</span>.
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-sm font-medium text-white/70 hover:text-brand-primary transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
          <motion.a
            href="#contact"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="btn-primary py-2 px-5 text-sm"
          >
            Let's Talk
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-white/70 hover:text-brand-primary"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-12">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-3xl md:text-4xl font-display font-bold mb-4"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-white/60 max-w-2xl"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: '60px' }}
      viewport={{ once: true }}
      className="h-1 bg-brand-primary mt-4"
    />
  </div>
);

export default function App() {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [hasKey, setHasKey] = useState(false);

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
      "Analyzing your unique features...",
      "Infusing life into the portrait...",
      "Rendering your digital twin...",
      "Applying fintech-grade animations...",
      "Finalizing your living portrait..."
    ];
    
    let msgIndex = 0;
    const msgInterval = setInterval(() => {
      setLoadingMessage(messages[msgIndex]);
      msgIndex = (msgIndex + 1) % messages.length;
    }, 3000);

    try {
      const { GoogleGenAI } = await import("@google/genai");
      const ai = new GoogleGenAI({ apiKey: (process.env as any).API_KEY });
      
      // Fetch the original image as base64
      const imgResponse = await fetch("https://storage.googleapis.com/static.aistudio.google.com/content/file-0.png");
      const blob = await imgResponse.blob();
      const base64Data = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
        reader.readAsDataURL(blob);
      });

      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-lite-generate-preview',
        prompt: 'A professional, subtle animation of a bald-headed man in a white shirt and dark vest. He is looking slightly to the side and then back at the camera with a confident, innovative smile. Subtle head movement and blinking. High quality, cinematic lighting, maintaining the exact appearance of the man in the image.',
        image: {
          imageBytes: base64Data,
          mimeType: 'image/png',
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
      // If requested entity not found, reset key
      if (error instanceof Error && error.message.includes("Requested entity was not found")) {
        setHasKey(false);
      }
    } finally {
      clearInterval(msgInterval);
      setIsGenerating(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('sending');
    
    // Simulate API call
    setTimeout(() => {
      setFormStatus('sent');
      const formData = new FormData(e.currentTarget);
      const name = formData.get('name');
      const subject = formData.get('subject');
      const message = formData.get('message');
      
      // Construct mailto link as a fallback/functional part
      const mailtoLink = `mailto:iankariri2@gmail.com?subject=${encodeURIComponent(subject as string)}&body=${encodeURIComponent(`Name: ${name}\n\n${message}`)}`;
      window.location.href = mailtoLink;
    }, 1500);
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-primary/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-secondary/20 rounded-full blur-[120px] animate-pulse delay-1000" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-widest uppercase text-brand-primary mb-6">
              Finance-Tech Innovator
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter mb-8 leading-[1.1]">
              I build financial systems <br />
              <span className="text-gradient">powered by technology</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 max-w-3xl mx-auto mb-12 font-light">
              Accounting | Finance | Technology | Innovation. <br className="hidden md:block" />
              Bridging the gap between traditional finance and modern digital ecosystems.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#projects" className="btn-primary group flex items-center gap-2">
                View Projects <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#contact" className="btn-secondary">
                Contact Me
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll to explore</span>
          <ChevronDown className="animate-bounce" size={20} />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-brand-surface/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading 
                title="Ian Kariri: The Intersection of Finance & IT" 
                subtitle="Based at Maseno University, Kenya, I am redefining how financial systems operate in the digital age."
              />
              <div className="space-y-6 text-white/70 leading-relaxed">
                <p>
                  As a student of Accounting and Finance with IT, I don't just see numbers; I see data points that tell a story. My mission is to leverage technology to solve complex financial problems, from auditing efficiency to alternative credit scoring.
                </p>
                <p>
                  I am passionate about financial inclusion and believe that the future of the global economy lies in the seamless integration of robust accounting principles with cutting-edge technological solutions.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="glass p-4 rounded-2xl">
                    <h4 className="text-brand-primary font-bold text-2xl">3+</h4>
                    <p className="text-xs text-white/50 uppercase tracking-wider">Years Learning</p>
                  </div>
                  <div className="glass p-4 rounded-2xl">
                    <h4 className="text-brand-secondary font-bold text-2xl">5+</h4>
                    <p className="text-xs text-white/50 uppercase tracking-wider">Projects Built</p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[3/4] rounded-3xl overflow-hidden glass p-2 relative">
                {isGenerating ? (
                  <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/80 rounded-2xl p-6 text-center">
                    <div className="w-16 h-16 border-4 border-brand-primary border-t-transparent rounded-full animate-spin mb-6" />
                    <p className="text-brand-primary font-display font-bold text-lg mb-2">Generating Magic...</p>
                    <p className="text-white/60 text-sm animate-pulse">{loadingMessage}</p>
                  </div>
                ) : videoUrl ? (
                  <video 
                    src={videoUrl} 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    className="w-full h-full object-cover rounded-2xl"
                  />
                ) : (
                  <img 
                    src="https://storage.googleapis.com/static.aistudio.google.com/content/file-0.png" 
                    alt="Ian Kariri - Finance-Tech Innovator" 
                    className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                )}
              </div>
              
              <div className="absolute -bottom-6 -right-6 z-20 flex flex-col gap-3">
                <div className="glass p-6 rounded-2xl max-w-[220px]">
                  <p className="text-sm font-medium italic text-brand-primary">"Innovation is the bridge between today's finance and tomorrow's prosperity."</p>
                </div>
                
                {!videoUrl && !isGenerating && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={animatePortrait}
                    className="glass px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-brand-primary border border-brand-primary/30 flex items-center gap-2 hover:bg-brand-primary hover:text-black transition-all"
                  >
                    <Cpu size={16} />
                    {hasKey ? 'Animate Portrait' : 'Unlock Living Portrait'}
                  </motion.button>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            title="Core Competencies" 
            subtitle="A unique blend of financial expertise and technical proficiency."
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Finance Skills */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-3xl hover:border-brand-primary/50 transition-colors group"
            >
              <div className="w-12 h-12 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary mb-6 group-hover:scale-110 transition-transform">
                <BarChart3 size={24} />
              </div>
              <h3 className="text-xl font-display font-bold mb-6">Finance & Accounting</h3>
              <ul className="space-y-4">
                {[
                  'Financial Analysis & Reporting',
                  'CPA (In Progress)',
                  'Auditing & Assurance',
                  'Taxation & Compliance',
                  'Management Accounting'
                ].map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-white/70 text-sm">
                    <CheckCircle2 size={16} className="text-brand-primary" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Tech Skills */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass p-8 rounded-3xl hover:border-brand-secondary/50 transition-colors group"
            >
              <div className="w-12 h-12 bg-brand-secondary/10 rounded-xl flex items-center justify-center text-brand-secondary mb-6 group-hover:scale-110 transition-transform">
                <Code size={24} />
              </div>
              <h3 className="text-xl font-display font-bold mb-6">Technology</h3>
              <ul className="space-y-4">
                {[
                  'HTML5 & CSS3 (Tailwind)',
                  'UI/UX Design Principles',
                  'JavaScript Fundamentals',
                  'Web Development',
                  'System Analysis'
                ].map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-white/70 text-sm">
                    <CheckCircle2 size={16} className="text-brand-secondary" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Tools Skills */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass p-8 rounded-3xl hover:border-white/40 transition-colors group"
            >
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
                <Cpu size={24} />
              </div>
              <h3 className="text-xl font-display font-bold mb-6">Tools & Emerging Tech</h3>
              <ul className="space-y-4">
                {[
                  'Advanced Microsoft Excel',
                  'Power BI & Data Viz',
                  'Python for Finance',
                  'Oracle Financials',
                  'IoT & Blockchain Basics'
                ].map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-white/70 text-sm">
                    <CheckCircle2 size={16} className="text-white/40" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-brand-surface/50">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading 
            title="Featured Projects" 
            subtitle="A showcase of my work at the intersection of finance and technology."
          />

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Oracle Financials: UX Transformation',
                category: 'Enterprise Solution',
                problem: 'Legacy ERP systems often suffer from complex, non-responsive interfaces that hinder executive decision-making.',
                solution: 'A modern, responsive dashboard layer for Oracle Financials Cloud, featuring real-time KPI tracking and automated reporting visualizations.',
                tech: ['React', 'Oracle Cloud API', 'Tailwind CSS'],
                image: 'https://picsum.photos/seed/oracle/800/500'
              },
              {
                title: 'CrediPulse: Alternative Scoring',
                category: 'Fintech Innovation',
                problem: 'Traditional credit scoring models exclude millions of unbanked individuals in emerging markets.',
                solution: 'An AI-driven credit scoring engine that analyzes alternative data points like utility payments and mobile money usage to predict creditworthiness.',
                tech: ['Python', 'Data Science', 'Financial Logic'],
                image: 'https://picsum.photos/seed/fintech/800/500'
              },
              {
                title: 'AuditFlow: Automated Reconciliation',
                category: 'Internal Tool',
                problem: 'Manual bank reconciliation is the primary bottleneck in monthly financial closing cycles.',
                solution: 'A high-performance reconciliation engine that automates the matching of bank statements with internal ledgers using fuzzy logic.',
                tech: ['Python', 'Pandas', 'Excel Automation'],
                image: 'https://picsum.photos/seed/audit/800/500'
              },
              {
                title: 'Maseno Student Finance Hub',
                category: 'Community Project',
                problem: 'Students lack a centralized, transparent platform to manage their academic financial obligations.',
                solution: 'A comprehensive portal for Maseno University students to track fees, bursaries, and financial aid in a secure, intuitive environment.',
                tech: ['Web Dev', 'Database Design', 'UI/UX'],
                image: 'https://picsum.photos/seed/maseno/800/500'
              }
            ].map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group glass rounded-3xl overflow-hidden flex flex-col"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark to-transparent opacity-60" />
                  <div className="absolute bottom-6 left-6">
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-primary mb-2 block">{project.category}</span>
                    <h3 className="text-2xl font-display font-bold">{project.title}</h3>
                  </div>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <div className="mb-6 space-y-4">
                    <div>
                      <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">The Problem</h4>
                      <p className="text-sm text-white/70">{project.problem}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">The Solution</h4>
                      <p className="text-sm text-white/70">{project.solution}</p>
                    </div>
                  </div>
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    {project.tech.map(t => (
                      <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-medium text-white/60">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section id="vision" className="py-32 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-brand-primary/5 blur-[150px] rounded-full" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Globe className="mx-auto text-brand-primary mb-8 animate-pulse" size={48} />
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
              "The future of finance isn't just digital—it's <span className="text-gradient">inclusive, automated, and intelligent.</span>"
            </h2>
            <p className="text-xl text-white/60 font-light leading-relaxed mb-12">
              I believe in a world where financial systems are no longer barriers, but bridges. By integrating IT into core financial frameworks, we can create systems that are not only more efficient but also more accessible to everyone, everywhere.
            </p>
            <div className="flex justify-center gap-12">
              <div className="text-center">
                <p className="text-brand-primary font-bold text-3xl mb-1">100%</p>
                <p className="text-[10px] uppercase tracking-widest text-white/40">Digital Focus</p>
              </div>
              <div className="text-center">
                <p className="text-brand-secondary font-bold text-3xl mb-1">Global</p>
                <p className="text-[10px] uppercase tracking-widest text-white/40">Perspective</p>
              </div>
              <div className="text-center">
                <p className="text-white font-bold text-3xl mb-1">Ethical</p>
                <p className="text-[10px] uppercase tracking-widest text-white/40">Innovation</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-brand-surface/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading 
                title="Let's Build the Future" 
                subtitle="Whether you're looking for a collaborator, a consultant, or just want to talk fintech, I'm always open to new opportunities."
              />
              <div className="space-y-8 mt-12">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-black transition-all duration-300">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-widest mb-1">Email Me</p>
                    <p className="text-lg font-medium">iankariri2@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-brand-secondary group-hover:bg-brand-secondary group-hover:text-black transition-all duration-300">
                    <Linkedin size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-widest mb-1">LinkedIn</p>
                    <p className="text-lg font-medium">Ian Kariri</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-3xl"
            >
              <AnimatePresence mode="wait">
                {formStatus === 'sent' ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center py-12"
                  >
                    <div className="w-20 h-20 bg-brand-primary/20 rounded-full flex items-center justify-center text-brand-primary mb-6">
                      <CheckCircle2 size={40} />
                    </div>
                    <h3 className="text-2xl font-display font-bold mb-2">Message Prepared!</h3>
                    <p className="text-white/60 mb-8">Your email client should have opened with the message ready to send. If not, click the button below.</p>
                    <button 
                      onClick={() => setFormStatus('idle')}
                      className="btn-secondary"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6" 
                    onSubmit={handleFormSubmit}
                  >
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-white/40">Name</label>
                        <input name="name" required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-primary transition-colors" placeholder="John Doe" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-white/40">Email</label>
                        <input name="email" required type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-primary transition-colors" placeholder="john@example.com" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/40">Subject</label>
                      <input name="subject" required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-primary transition-colors" placeholder="Project Inquiry" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-white/40">Message</label>
                      <textarea name="message" required rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-primary transition-colors resize-none" placeholder="Tell me about your project..."></textarea>
                    </div>
                    <button 
                      type="submit" 
                      disabled={formStatus === 'sending'}
                      className="btn-primary w-full py-4 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {formStatus === 'sending' ? (
                        <>Processing...</>
                      ) : (
                        <>Send Message <ArrowRight size={18} /></>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xl font-display font-bold tracking-tighter">
            FIN<span className="text-brand-primary">TECH</span>.
          </div>
          <div className="text-white/40 text-sm">
            © {new Date().getFullYear()} Ian Kariri. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/40 hover:text-white transition-colors"><Github size={20} /></a>
            <a href="https://linkedin.com/in/ian-kariri" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="mailto:iankariri2@gmail.com" className="text-white/40 hover:text-white transition-colors"><Mail size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
