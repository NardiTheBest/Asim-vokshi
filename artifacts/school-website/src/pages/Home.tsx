import { useRef, useEffect, useState } from "react";
import { Link } from "wouter";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Globe, Laptop, Award, Trophy, ChevronRight, Users, BookOpen } from "lucide-react";
import { PageTransition } from "@/components/ui/PageTransition";
import { AnimateOnView } from "@/components/ui/AnimateOnView";
import { useGetNews } from "@workspace/api-client-react";
import { NewsCard } from "@/components/shared/NewsCard";

function useCounter(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  useEffect(() => {
    if (!isInView) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setCount(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(step);
    };
    const id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [isInView, target, duration]);
  return { count, ref };
}

function StatCard({ target, suffix = "", label, icon: Icon }: { target: number; suffix?: string; label: string; icon: React.ElementType }) {
  const { count, ref } = useCounter(target, 2000);
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-8 py-6 text-primary">
      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-1">
        <Icon size={18} className="text-primary" />
      </div>
      <span ref={ref} className="text-3xl md:text-4xl font-display font-bold tabular-nums text-primary">
        {count}{suffix}
      </span>
      <span className="text-slate-500 text-xs font-medium uppercase tracking-[0.15em] text-center leading-snug">
        {label}
      </span>
    </div>
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] } },
};

type HeroPhase = "playing" | "frozen" | "revealed";

const GLOWS = [
  { top: "8%",  left: "5%",  w: 480, h: 340, rgb: "59,130,246",  baseOpacity: 0.28, dur: 4.5, delay: 0.0 },
  { top: "50%", left: "58%", w: 560, h: 420, rgb: "99,102,241",  baseOpacity: 0.22, dur: 5.8, delay: 0.5 },
  { top: "70%", left: "20%", w: 400, h: 300, rgb: "14,165,233",  baseOpacity: 0.20, dur: 4.0, delay: 0.9 },
  { top: "15%", left: "72%", w: 340, h: 260, rgb: "168,85,247",  baseOpacity: 0.16, dur: 6.3, delay: 0.3 },
  { top: "38%", left: "38%", w: 300, h: 240, rgb: "37,99,235",   baseOpacity: 0.18, dur: 5.1, delay: 1.1 },
  { top: "82%", left: "68%", w: 260, h: 200, rgb: "139,92,246",  baseOpacity: 0.14, dur: 3.7, delay: 0.7 },
];

function getInitialPhase(): HeroPhase {
  if (typeof window === "undefined") return "playing";
  const isMobile = window.innerWidth < 768;
  const alreadyPlayed = sessionStorage.getItem("heroIntroPlayed") === "1";
  return isMobile || alreadyPlayed ? "revealed" : "playing";
}

export default function Home() {
  const { data: newsData, isLoading: isNewsLoading } = useGetNews({ limit: 3 });
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [phase, setPhase] = useState<HeroPhase>(getInitialPhase);
  const [isMobile] = useState(() => typeof window !== "undefined" && window.innerWidth < 768);

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.6], ["0%", "-6%"]);

  useEffect(() => {
    const v = videoRef.current;
    if (v && phase === "playing") v.playbackRate = 4;
  }, []);

  const handleVideoEnd = () => {
    if (videoRef.current) videoRef.current.pause();
    sessionStorage.setItem("heroIntroPlayed", "1");
    setPhase("frozen");
    setTimeout(() => setPhase("revealed"), 900);
  };

  return (
    <PageTransition>
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-screen min-h-[700px] overflow-hidden bg-[#04080f]">

        {/* Video — desktop only, blazing fast, freezes on last frame */}
        {!isMobile && (
          <div className="absolute inset-0 z-0">
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              onEnded={handleVideoEnd}
              className="w-full h-full object-cover object-center"
            >
              <source src={`${import.meta.env.BASE_URL}hero-video.mp4`} type="video/mp4" />
            </video>
          </div>
        )}

        {/* Mobile static background gradient */}
        {isMobile && (
          <div className="absolute inset-0 z-0" style={{ background: "radial-gradient(ellipse 120% 100% at 50% 0%, #0d1f4a 0%, #04080f 60%)" }} />
        )}

        {/* ── DARK TINTED ATMOSPHERE — fades in after video ends, always shown on mobile ── */}
        <motion.div
          className="absolute inset-0 z-10"
          style={{ background: "rgba(4, 8, 20, 0.88)" }}
          initial={{ opacity: isMobile ? 1 : 0 }}
          animate={{ opacity: phase !== "playing" ? 1 : 0 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />

        {/* ── ANIMATED GLOW ORBS — desktop only for performance ── */}
        {!isMobile && GLOWS.map((g, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              top: g.top,
              left: g.left,
              width: g.w,
              height: g.h,
              background: `radial-gradient(ellipse, rgba(${g.rgb},${g.baseOpacity}) 0%, transparent 70%)`,
              filter: "blur(50px)",
              translateX: "-50%",
              translateY: "-50%",
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={
              phase !== "playing"
                ? {
                    opacity: [0, g.baseOpacity * 4, g.baseOpacity * 2.5, g.baseOpacity * 3.5],
                    scale:   [0.5, 1.15, 0.9, 1.05],
                  }
                : { opacity: 0, scale: 0.5 }
            }
            transition={{
              duration: g.dur,
              delay: g.delay,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Mobile subtle glows — static, no animation */}
        {isMobile && (
          <>
            <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(59,130,246,0.18) 0%, transparent 70%)", filter: "blur(40px)" }} />
            <div className="absolute bottom-[5%] right-[-5%] w-[50vw] h-[50vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(99,102,241,0.14) 0%, transparent 70%)", filter: "blur(35px)" }} />
          </>
        )}

        {/* ── CENTERED CONTENT — rises in after reveal phase ── */}
        <motion.div
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6"
          style={{ opacity: contentOpacity, y: contentY }}
        >
          <AnimatePresence>
            {phase === "revealed" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center"
              >
                {/* School logo badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.9, delay: 0.0, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className="mb-6"
                >
                  <div className="relative">
                    <img
                      src={`${import.meta.env.BASE_URL}logo.png`}
                      alt="Asim Vokshi Logo"
                      className="w-20 h-20 sm:w-24 sm:h-24 object-contain drop-shadow-[0_0_24px_rgba(99,140,255,0.5)]"
                    />
                  </div>
                </motion.div>

                {/* Eyebrow */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className="text-white/40 text-[9px] tracking-[0.6em] uppercase font-semibold mb-8"
                >
                  Tiranë &nbsp;·&nbsp; Shqipëri &nbsp;·&nbsp; Est. 1965
                </motion.p>

                {/* Sub-label */}
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.22, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className="text-white/35 text-[11px] tracking-[0.38em] uppercase font-medium mb-5"
                >
                  Gjimnaz · Drejtim Gjuhësor
                </motion.p>

                {/* School name — massive, centered, glowing */}
                <motion.h1
                  initial={{ opacity: 0, y: 32, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 1.0, delay: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className="font-display font-black text-white uppercase leading-[0.85] tracking-[-0.02em]"
                  style={{
                    fontSize: "clamp(4.2rem, 11vw, 9.5rem)",
                    textShadow: "0 0 60px rgba(99,140,255,0.35), 0 0 120px rgba(99,102,241,0.2), 0 4px 40px rgba(0,0,0,0.8)",
                  }}
                >
                  ASIM<br />VOKSHI
                </motion.h1>

                {/* Horizontal divider */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.9, delay: 0.75, ease: "easeOut" }}
                  className="w-24 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent mt-9 mb-8"
                />

                {/* Tagline */}
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.88, ease: "easeOut" }}
                  className="text-white/55 text-sm sm:text-base leading-relaxed max-w-sm mb-10"
                >
                  Formojmë brezat nëpërmjet gjuhëve,<br />kulturës dhe ekselencës akademike.
                </motion.p>

                {/* CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 1.05, ease: "easeOut" }}
                  className="flex flex-col sm:flex-row items-center gap-4"
                >
                  <Link
                    href="/kontakt"
                    className="group inline-flex items-center gap-3 px-8 py-3.5 bg-white text-[#04080f] text-[11px] font-black tracking-[0.25em] uppercase hover:bg-white/90 transition-all duration-300"
                    style={{ boxShadow: "0 0 40px rgba(255,255,255,0.15)" }}
                  >
                    Apliko Tani
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                  <Link
                    href="/rreth-nesh"
                    className="inline-flex items-center gap-3 px-8 py-3.5 border border-white/25 text-white text-[11px] font-bold tracking-[0.25em] uppercase hover:border-white/60 hover:bg-white/8 transition-all duration-300"
                  >
                    Zbulo Shkollën
                  </Link>
                </motion.div>

                {/* Stats — bottom */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.9, delay: 1.4, ease: "easeOut" }}
                  className="flex items-center gap-10 sm:gap-16 mt-16"
                >
                  {[
                    { value: "1 200+", label: "Studentë" },
                    { value: "85", label: "Mësues" },
                    { value: "75+", label: "Vite Histori" },
                  ].map((s, i) => (
                    <div key={i} className="flex items-center gap-10 sm:gap-16">
                      {i > 0 && <div className="w-px h-6 bg-white/15" />}
                      <div>
                        <p className="text-white font-black text-lg sm:text-xl leading-none tracking-tight"
                          style={{ textShadow: "0 0 20px rgba(99,140,255,0.4)" }}>
                          {s.value}
                        </p>
                        <p className="text-white/35 text-[9px] tracking-[0.3em] uppercase mt-1.5 font-medium">{s.label}</p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="relative bg-gradient-to-b from-[#060e1f] to-blue-50 z-10">
        <AnimateOnView direction="up">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 -translate-y-10">
            <div
              className="backdrop-blur-2xl border border-white/20 rounded-3xl overflow-hidden shadow-[0_32px_80px_rgba(37,99,235,0.18)]"
              style={{ background: "rgba(255,255,255,0.82)" }}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-blue-100/60">
                <StatCard target={1200} suffix="+" label="Studentë Ekselentë" icon={Users} />
                <StatCard target={85} label="Mësues të Kualifikuar" icon={BookOpen} />
                <StatCard target={75} suffix="+" label="Vite Histori & Traditë" icon={Award} />
              </div>
            </div>
          </div>
        </AnimateOnView>
      </section>

      {/* ── WHY ASIM VOKSHI ── */}
      <section className="pt-6 pb-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <AnimateOnView direction="left" className="lg:w-5/12">
              <span className="text-primary font-semibold tracking-[0.2em] uppercase text-xs mb-4 block">Pse Asim Vokshi?</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground leading-[1.1] mb-6">
                Një trashëgimi
                <br />
                <span className="text-primary italic">inovacioni</span>
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-md">
                Për më shumë se shtatë dekada, Gjimnazi "Asim Vokshi" ka qenë sinonim i përsosmërisë akademike. Ne kombinojmë traditën me metodat më moderne të mësimdhënies.
              </p>
              <Link
                href="/rreth-nesh"
                className="inline-flex items-center gap-3 text-primary font-semibold hover:text-blue-700 transition-colors group text-sm"
              >
                Mëso më shumë rreth historisë sonë
                <div className="w-8 h-[2px] bg-primary group-hover:w-14 transition-all duration-300" />
              </Link>
            </AnimateOnView>

            <div className="lg:w-7/12 grid grid-cols-1 sm:grid-cols-2 gap-5 relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-100/30 rounded-full blur-[100px] -z-10 pointer-events-none" />
              {[
                { icon: Award, color: "text-primary", bg: "bg-primary/8 group-hover:bg-primary", glow: "rgba(37,99,235,0.12)", title: "Ekselencë Akademike", desc: "Kurrikulë rigoroze që përgatit nxënësit për universitetet më të mira brenda dhe jashtë vendit.", delay: 0.1, offset: true },
                { icon: Globe, color: "text-blue-600", bg: "bg-blue-100 group-hover:bg-blue-600", glow: "rgba(37,99,235,0.1)", title: "Program Ndërkombëtar", desc: "Shkëmbime kulturore dhe projekte me shkolla partnere evropiane.", delay: 0.2, offset: false },
                { icon: Laptop, color: "text-sky-600", bg: "bg-sky-100 group-hover:bg-sky-600", glow: "rgba(14,165,233,0.1)", title: "Laboratorë Modernë", desc: "Infrastrukturë e avancuar për shkencat e natyrës dhe teknologjinë.", delay: 0.3, offset: true },
                { icon: Trophy, color: "text-primary", bg: "bg-primary/8 group-hover:bg-primary", glow: "rgba(37,99,235,0.12)", title: "Sport & Arte", desc: "Zhvillim i gjithanshëm përmes klubeve sportive dhe artistike.", delay: 0.4, offset: false },
              ].map((item, i) => (
                <AnimateOnView key={i} delay={item.delay} direction="up" className={item.offset ? "sm:mt-10" : ""}>
                  <motion.div
                    className="relative p-7 rounded-3xl border border-blue-100/80 cursor-default overflow-hidden group"
                    style={{ background: "rgba(255,255,255,0.75)", backdropFilter: "blur(16px)" }}
                    whileHover={{ y: -6, boxShadow: `0 24px 60px ${item.glow}, 0 8px 24px rgba(0,0,0,0.06)` }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-400" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 100%)" }} />
                    <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center ${item.color} mb-5 group-hover:text-white transition-all duration-400 group-hover:scale-110 group-hover:rotate-3 relative z-10`}>
                      <item.icon size={22} />
                    </div>
                    <h3 className="text-base font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors relative z-10">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed relative z-10">{item.desc}</p>
                  </motion.div>
                </AnimateOnView>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── QUICK LINKS / INTRO SECTIONS ── */}
      <section className="py-20 relative overflow-hidden border-y border-blue-100">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50" />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(99,102,241,0.08) 0%, transparent 70%)", filter: "blur(60px)" }} />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(37,99,235,0.07) 0%, transparent 70%)", filter: "blur(50px)" }} />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <AnimateOnView className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-foreground mb-2">Eksploroni Shkollën Tonë</h2>
            <p className="text-muted-foreground text-sm">Gjithçka që keni nevojë të dini, në një vend.</p>
          </AnimateOnView>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { href: "/stafi", label: "Stafi Akademik", icon: Users, desc: "85 mësues të kualifikuar" },
              { href: "/departamentet", label: "Departamentet", icon: BookOpen, desc: "6 departamente, 40+ lëndë" },
              { href: "/jeta-studentore", label: "Jeta Studentore", icon: Trophy, desc: "Klube, sport, projekte" },
              { href: "/kalendari", label: "Kalendari", icon: Award, desc: "Ngjarjet e vitit shkollor" },
            ].map((item, i) => (
              <AnimateOnView key={i} delay={i * 0.08} direction="up">
                <Link href={item.href}>
                  <motion.div
                    className="group relative rounded-2xl border border-white/70 p-5 text-center overflow-hidden cursor-pointer"
                    style={{ background: "rgba(255,255,255,0.7)", backdropFilter: "blur(20px)" }}
                    whileHover={{ y: -5, boxShadow: "0 20px 50px rgba(37,99,235,0.12)", borderColor: "rgba(37,99,235,0.25)" }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "linear-gradient(135deg, rgba(37,99,235,0.04) 0%, transparent 70%)" }} />
                    <motion.div
                      className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center text-primary mx-auto mb-3"
                      whileHover={{ scale: 1.15, rotate: 5 }}
                      style={{ background: "rgba(37,99,235,0.08)" }}
                    >
                      <motion.div
                        animate={{ rotate: 0 }}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <item.icon size={18} />
                      </motion.div>
                    </motion.div>
                    <h3 className="font-bold text-sm text-foreground mb-1 group-hover:text-primary transition-colors relative z-10">{item.label}</h3>
                    <p className="text-xs text-muted-foreground relative z-10">{item.desc}</p>
                  </motion.div>
                </Link>
              </AnimateOnView>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWS SECTION ── */}
      <section className="py-24 bg-white border-t border-blue-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-6">
            <AnimateOnView direction="left">
              <p className="text-primary text-xs font-semibold uppercase tracking-[0.2em] mb-3">Aktualisht</p>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground relative inline-block">
                Lajme & Njoftime
                <motion.div
                  className="absolute -bottom-3 left-0 h-[3px] bg-gradient-to-r from-primary to-primary/20 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: "60%" }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.9, ease: "easeOut" }}
                />
              </h2>
            </AnimateOnView>
            <AnimateOnView direction="right" delay={0.2}>
              <Link
                href="/lajme"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-blue-200 bg-white text-foreground font-semibold hover:border-primary hover:text-primary hover:-translate-y-0.5 transition-all shadow-sm text-sm"
              >
                Të gjitha lajmet <ChevronRight size={16} />
              </Link>
            </AnimateOnView>
          </div>

          {isNewsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {[1, 2, 3].map((i) => (
                <div key={i} className="animate-pulse bg-blue-50 rounded-3xl h-[420px] border border-blue-100" />
              ))}
            </div>
          ) : newsData?.items && newsData.items.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {newsData.items.map((news, index) => (
                <AnimateOnView key={news.id} delay={index * 0.1} direction="up">
                  <NewsCard news={news} />
                </AnimateOnView>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-blue-50 rounded-3xl border border-dashed border-blue-200">
              <p className="text-muted-foreground">Nuk ka lajme për momentin.</p>
            </div>
          )}
        </div>
      </section>

      {/* ── CALL TO ACTION ── */}
      <section className="relative py-28 bg-[#e8f4fd] overflow-hidden border-t border-blue-100">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_50%,rgba(186,230,255,0.5),transparent_70%)]" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />

        <div className="max-w-4xl mx-auto px-5 text-center relative z-10">
          <AnimateOnView direction="up">
            <span className="text-primary font-semibold tracking-[0.25em] uppercase text-xs mb-6 block">Bëhuni Pjesë</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-[1.08] text-[#0a192f]">
              E ardhmja fillon këtu.
            </h2>
            <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              Bëhuni pjesë e një komuniteti që ndez shkëndijën e dijes çdo ditë. Apliko për vitin akademik 2024–2025.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/kontakt"
                className="group relative inline-flex items-center gap-3 px-10 py-4 rounded-2xl font-semibold text-sm overflow-hidden shadow-[0_8px_40px_rgba(37,99,235,0.25)] hover:shadow-[0_12px_60px_rgba(37,99,235,0.4)] hover:-translate-y-0.5 hover:scale-[1.02] transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[hsl(216,61%,26%)] to-[hsl(216,61%,40%)]" />
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
                <span className="relative z-10 text-white font-bold">Apliko Tani</span>
                <ArrowRight size={16} className="relative z-10 text-white group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/rreth-nesh"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold text-sm text-primary bg-white border border-blue-200 hover:border-primary hover:-translate-y-0.5 transition-all duration-300 shadow-sm"
              >
                Mëso Më Shumë
              </Link>
            </div>
          </AnimateOnView>
        </div>
      </section>
    </PageTransition>
  );
}
