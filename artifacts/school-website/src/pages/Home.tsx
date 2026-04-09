import { useRef } from "react";
import { Link } from "wouter";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Globe, Laptop, Award, Trophy, ChevronRight, Users, BookOpen, Star } from "lucide-react";
import { PageTransition } from "@/components/ui/PageTransition";
import { AnimateOnView } from "@/components/ui/AnimateOnView";
import { useGetNews } from "@workspace/api-client-react";
import { NewsCard } from "@/components/shared/NewsCard";
import { useEffect, useState } from "react";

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

export default function Home() {
  const { data: newsData, isLoading: isNewsLoading } = useGetNews({ limit: 3 });
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.6], ["0%", "-8%"]);

  return (
    <PageTransition>
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative h-screen min-h-[700px] flex items-center overflow-hidden bg-[#060e1f]">

        {/* Video — plays once, freezes on last frame, shown from top */}
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            onEnded={() => { if (videoRef.current) videoRef.current.pause(); }}
            className="w-full h-full object-cover object-center"
          >
            <source src={`${import.meta.env.BASE_URL}hero-video.mp4`} type="video/mp4" />
          </video>
        </div>

        {/* Tint: darkens top for text legibility, fades out toward bottom so video shines through */}
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-black/20 to-black/5" />

        {/* Content — flush to top, just below navbar */}
        <motion.div
          className="relative z-20 w-full pt-16 pb-16 px-5 sm:px-8 lg:px-12"
          style={{ opacity: contentOpacity, y: contentY }}
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto text-center"
          >
            {/* Location line */}
            <motion.p
              variants={itemVariants}
              className="text-white/55 text-[11px] tracking-[0.28em] uppercase font-medium mb-5"
            >
              Tiranë · Shqipëri · Themeluar 1965
            </motion.p>

            {/* Full school name — two-tier treatment */}
            <motion.h1
              variants={itemVariants}
              className="text-white font-display font-bold leading-tight"
              style={{ textShadow: "0 2px 20px rgba(0,0,0,0.7)" }}
            >
              <span className="block text-base sm:text-lg md:text-xl tracking-[0.18em] uppercase font-semibold text-white/80 mb-2">
                Gjimnaz me Drejtim të Orientuar Gjuhësor
              </span>
              <span
                className="block font-display font-bold text-white"
                style={{ fontSize: "clamp(2.6rem, 7vw, 5.5rem)", letterSpacing: "-0.01em" }}
              >
                Asim Vokshi
              </span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-white/65 text-sm md:text-base leading-relaxed mt-5 mb-8 max-w-xl mx-auto"
              style={{ textShadow: "0 1px 8px rgba(0,0,0,0.5)" }}
            >
              Formojmë brezat nëpërmjet gjuhëve, kulturës dhe ekselencës akademike që nga viti 1965.
            </motion.p>

            {/* Single CTA */}
            <motion.div variants={itemVariants}>
              <Link
                href="/rreth-nesh"
                className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-2xl font-semibold text-sm text-white bg-white/15 backdrop-blur-md border border-white/30 hover:bg-white/25 hover:border-white/50 hover:-translate-y-0.5 transition-all duration-300"
              >
                Zbulo Shkollën
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform duration-300" />
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="relative bg-blue-50 z-10">
        <AnimateOnView direction="up">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 -translate-y-10">
            <div className="bg-white backdrop-blur-2xl border border-blue-100 rounded-3xl shadow-[0_32px_80px_rgba(37,99,235,0.1)] overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-blue-100">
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
                { icon: Award, color: "text-primary", bg: "bg-primary/8 group-hover:bg-primary", title: "Ekselencë Akademike", desc: "Kurrikulë rigoroze që përgatit nxënësit për universitetet më të mira brenda dhe jashtë vendit.", delay: 0.1, offset: true },
                { icon: Globe, color: "text-blue-600", bg: "bg-blue-100 group-hover:bg-blue-600", title: "Program Ndërkombëtar", desc: "Shkëmbime kulturore dhe projekte me shkolla partnere evropiane.", delay: 0.2, offset: false },
                { icon: Laptop, color: "text-sky-600", bg: "bg-sky-100 group-hover:bg-sky-600", title: "Laboratorë Modernë", desc: "Infrastrukturë e avancuar për shkencat e natyrës dhe teknologjinë.", delay: 0.3, offset: true },
                { icon: Trophy, color: "text-primary", bg: "bg-primary/8 group-hover:bg-primary", title: "Sport & Arte", desc: "Zhvillim i gjithanshëm përmes klubeve sportive dhe artistike.", delay: 0.4, offset: false },
              ].map((item, i) => (
                <AnimateOnView key={i} delay={item.delay} direction="up" className={item.offset ? "sm:mt-10" : ""}>
                  <div className="bg-white p-7 rounded-3xl shadow-sm border border-blue-100 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-100 transition-all duration-400 group cursor-default">
                    <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center ${item.color} mb-5 group-hover:text-white transition-all duration-400 group-hover:scale-110 group-hover:rotate-3`}>
                      <item.icon size={22} />
                    </div>
                    <h3 className="text-base font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </AnimateOnView>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── QUICK LINKS / INTRO SECTIONS ── */}
      <section className="py-16 bg-blue-50 border-y border-blue-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <AnimateOnView className="text-center mb-10">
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
                <Link href={item.href} className="group block bg-white rounded-2xl border border-blue-100 p-5 hover:shadow-md hover:-translate-y-1 hover:border-primary/20 transition-all duration-300 text-center">
                  <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center text-primary mx-auto mb-3 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <item.icon size={18} />
                  </div>
                  <h3 className="font-bold text-sm text-foreground mb-1 group-hover:text-primary transition-colors">{item.label}</h3>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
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
