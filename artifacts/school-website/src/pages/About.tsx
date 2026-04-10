import { motion, useScroll, useSpring } from "framer-motion";
import { BookOpen, Target, Heart, Award, ChevronDown, Star, GraduationCap, Globe } from "lucide-react";
import { PageTransition } from "@/components/ui/PageTransition";
import { AnimateOnView } from "@/components/ui/AnimateOnView";
import { useRef } from "react";

const TIMELINE_EVENTS = [
  { year: "1965", title: "Themelimi i Shkollës", desc: "Shkolla e Mesme me Orientim Gjuhësor u hap në Tiranë më 15 shtator 1965. Fillimisht ofronte mësim të gjuhëve anglisht, frëngjisht, rusisht dhe latinisht." },
  { year: "1977", title: "Emërtimi 'Asim Vokshi'", desc: "Shkolla mori emrin 'Asim Vokshi', në nderim të figurës patriotike të njohur nga Gjakova, Kosovë." },
  { year: "1979–1980", title: "Shtimi i Gjuhëve të Reja", desc: "U shtuan gjuha italiane, gjermane dhe spanjolle. Këto gjuhë u rihapën sërish në vitin 1990 pas një ndërprerjeje." },
  { year: "1998", title: "Seksionet Dygjuhëshe", desc: "U hapën seksionet dygjuhëshe italisht-shqip dhe frëngjisht-shqip, duke zgjeruar ofertën kurrikulare." },
  { year: "2004", title: "Plani i Ri Mësimor", desc: "Ndryshim i rëndësishëm kurrikular: nxënësit tani mësonin tri gjuhë të huaja dhe u shtuan lëndë të reja si informatika dhe psikologjia." },
  { year: "2009–2010", title: "Reforma Arsimore", desc: "Shkolla u përfshi në reformën arsimore kombëtare. Në vitin 2010 u kthye zyrtarisht në gjimnaz me orientim gjuhësor." },
  { year: "2024", title: "Rikonstruksioni i Plotë", desc: "Në shkurt 2024 përfundoi rikonstruksioni i plotë i godinës me mbështetjen e programit EU4Schools, financuar nga BE-ja dhe zbatuar nga UNDP. Sot shkolla është e pajisur me laboratorë modernë, klasa me tabela interaktive dhe projektorë, bibliotekë dhe mjedise sportive." },
];

const NOTABLE_ALUMNI = [
  { name: "Mirela Kumbaro", role: "Ministre e Arsimit (2025)", desc: "Profesore e Asociuar në gjuhësi pranë Universitetit të Tiranës. Master në Përkthim e Komunikim Ndërkulturor në E.S.I.T – Paris III. Doktoraturë në Studime Përkthimore (2009). Ministre e Kulturës (2013), Ministre e Arsimit (2025).", icon: GraduationCap },
  { name: "Ilir Rusi", role: "Prof. As. Dr. – Universiteti i Tiranës", desc: "Mbi 18 vjet eksperiencë pedagogjike dhe kërkimore në të Drejtën e Punës dhe të Konsumatorit. Zëvendësdekan, anëtar i Senatit dhe Kryetar i Këshillit të Etikës të UT-së. Autor i monografisë 'Përgjegjësia disiplinore në marrëdhëniet juridike të punës'.", icon: BookOpen },
  { name: "Artur Sula", role: "Profesor & Studiues", desc: "Profesor dhe studiues shqiptar i njohur për kontributet në gjuhësi dhe kulturë. Doktoraturë (2007). Master në Administrim Publik në Universitetin e Nebraskës, SHBA. Ka formuar breza studentësh dhe ka lënë pas trashëgimi të rëndësishme akademike.", icon: Award },
  { name: "Shezai Rrokaj", role: "Profesor & Studiues Gjuhësor", desc: "Profesor i shquar gjuhësor. Ka drejtuar projekte kombëtare dhe ndërkombëtare si 'PROMOALBA' (Universiteti i Leçes, Itali), 'VIAGGADR' dhe 'CIT'. Bashkëpunime me universitete në Francë, Itali dhe vendet e Ballkanit.", icon: Globe },
  { name: "Soni Malaj", role: "Këngëtare", desc: "Këngëtare e njohur shqiptare me karrierë të gjatë. Ka luajtur në muzikalin 'Chicago' (roli i Velma Kelit), ka prezantuar Festivalin e Këngës në RTSH (2005) dhe ka marrë pjesë në 'Dancing with the Stars'. E vlerësuar me çmime të shumta.", icon: Star },
  { name: "Arbër Hajdari", role: "Themelues i 'Fundjavë Ndryshe'", desc: "Lindur në Tiranë më 16 shkurt 1994. Themelues i fondacionit 'Fundjavë Ndryshe' — nismës më të madhe sociale në Shqipëri, me fokus ndihmë për njerëzit në nevojë dhe udhëheqje të të rinjve. Diplomuar me rezultate të shkëlqyera në Drejtësi.", icon: Heart },
  { name: "Dashamir Elezi", role: "Somelier i Njohur", desc: "Somelier shqiptar i njohur ndërkombëtarisht, i cili ka promovuar kulturën e verës dhe gastronomisë shqiptare. Ka marrë pjesë në evente dhe konkurse ndërkombëtare, duke përfaqësuar vendin me profesionalizëm.", icon: Award },
];

export default function About() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start center", "end center"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <PageTransition>
      {/* ── HERO ── */}
      <section className="relative min-h-[68vh] flex items-end pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#060e1f] via-[#091828] to-[#0d2040]" />
        <div className="absolute top-[-8%] right-[8%] w-[50vw] h-[50vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(59,130,246,0.18) 0%, transparent 65%)", filter: "blur(70px)" }} />
        <div className="absolute bottom-[0%] left-[2%] w-[35vw] h-[35vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(99,102,241,0.14) 0%, transparent 65%)", filter: "blur(60px)" }} />
        <div className="absolute top-[30%] left-[40%] w-[25vw] h-[25vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(14,165,233,0.10) 0%, transparent 65%)", filter: "blur(50px)" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#060e1f]/50 z-[1]" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
            <span className="text-white/40 font-bold tracking-[0.3em] uppercase text-xs mb-5 block">Identiteti Ynë</span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6" style={{ textShadow: "0 0 60px rgba(99,140,255,0.3)" }}>Rreth Nesh</h1>
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent mx-auto mb-7" />
            <p className="text-lg md:text-xl text-white/55 font-light leading-relaxed max-w-2xl mx-auto">
              Shkolla e Mesme me Orientim Gjuhësor "Asim Vokshi" — një institucion arsimor me histori të pasur dhe reputacion të shkëlqyer që nga viti 1965.
            </p>
          </motion.div>
        </div>

        <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white/30" animate={{ y: [0, 8, 0] }} transition={{ duration: 2.5, repeat: Infinity }}>
          <ChevronDown size={28} />
        </motion.div>
      </section>

      {/* ── OPENING QUOTE ── */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/60" />
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(99,102,241,0.07) 0%, transparent 70%)", filter: "blur(50px)" }} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <AnimateOnView>
            <motion.div
              className="inline-block rounded-3xl p-10 md:p-14"
              style={{ background: "rgba(255,255,255,0.8)", backdropFilter: "blur(24px)", border: "1px solid rgba(186,215,255,0.5)", boxShadow: "0 24px 80px rgba(37,99,235,0.08)" }}
            >
              <div className="w-12 h-1 bg-gradient-to-r from-primary to-blue-400 mx-auto mb-8 rounded-full" />
              <p className="text-2xl md:text-3xl font-display font-semibold text-foreground leading-tight mb-4 italic">
                "Dikur, kjo shkollë ishte si një dritare nga ku shihje Evropën. Sot, Evropa është këtu."
              </p>
              <div className="flex items-center justify-center gap-3 mt-8">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <BookOpen size={18} className="text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-foreground text-sm">Shkolla e Mesme me Orientim Gjuhësor</p>
                  <p className="text-muted-foreground text-xs">"Asim Vokshi", Tiranë</p>
                </div>
              </div>
            </motion.div>
          </AnimateOnView>
        </div>
      </section>

      {/* ── KUSH ISHTE ASIM VOKSHI ── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-white" />
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(37,99,235,0.05) 0%, transparent 70%)", filter: "blur(60px)" }} />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <AnimateOnView direction="left">
              <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block">Figura Historike</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">Kush ishte Asim Vokshi?</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">Asim Vokshi lindi në Gjakovë, Kosovë, në një familje me tradita patriotike. Arsimin fillor e nisi në qytetin e lindjes gjatë viteve 1916–1918 dhe e përfundoi në Kolgecaj. Shkollën e mesme e kreu në Shkodër.</p>
              <p className="text-muted-foreground leading-relaxed mb-4">Më pas, ndoqi Akademinë Ushtarake në Itali, nga u kthye në vitin 1932 me gradën nëntoger. Ai mori pjesë edhe në luftën e Spanjës.</p>
              <p className="text-muted-foreground leading-relaxed">Vdiq në Spanjë, më 4 tetor 1937. Shkolla mori emrin e tij në vitin 1977, duke e nderuar si figurë patriotike e shquar.</p>
            </AnimateOnView>

            <AnimateOnView direction="right">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { num: "1965", label: "Viti i Themelimit" },
                  { num: "1977", label: "Emërtimi 'Asim Vokshi'" },
                  { num: "2024", label: "Rikonstruksioni me BE" },
                  { num: "60+", label: "Vjet Eksperiencë" },
                ].map((s, i) => (
                  <motion.div
                    key={i}
                    className="rounded-2xl p-5 text-center"
                    style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(20px)", border: "1px solid rgba(186,215,255,0.6)", boxShadow: "0 8px 32px rgba(37,99,235,0.08)" }}
                    whileHover={{ y: -4, boxShadow: "0 16px 48px rgba(37,99,235,0.14)" }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="text-3xl font-display font-bold text-primary mb-1">{s.num}</p>
                    <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">{s.label}</p>
                  </motion.div>
                ))}
              </div>
            </AnimateOnView>
          </div>
        </div>
      </section>

      {/* ── SCHOOL DESCRIPTION ── */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-white to-indigo-50/40" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60vw] h-[30vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(37,99,235,0.06) 0%, transparent 70%)", filter: "blur(60px)" }} />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateOnView direction="up">
            <motion.div
              className="rounded-3xl p-8 md:p-12 text-center"
              style={{ background: "rgba(255,255,255,0.78)", backdropFilter: "blur(24px)", border: "1px solid rgba(186,215,255,0.5)", boxShadow: "0 20px 60px rgba(37,99,235,0.07)" }}
            >
              <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block">Kush Jemi</span>
              <h2 className="text-3xl font-display font-bold text-foreground mb-6">Shkolla "Asim Vokshi"</h2>
              <div className="max-w-3xl mx-auto space-y-4">
                <p className="text-muted-foreground leading-relaxed text-center">Shkolla e Mesme me Orientim Gjuhësor "Asim Vokshi" në Tiranë është një institucion arsimor me histori të pasur dhe reputacion të shkëlqyer. E themeluar më 15 shtator 1965 dhe emërtuar në nder të Asim Vokshit, shkolla jonë ka luajtur një rol të rëndësishëm në formimin akademik e kulturor të shumë brezave.</p>
                <p className="text-muted-foreground leading-relaxed text-center">Gjatë këtyre viteve, shkolla "Asim Vokshi" është dalluar për përgatitjen cilësore të nxënësve në fusha të ndryshme dhe ka qenë një pikë referimi në metodat mësimore, si dhe në organizimin e aktiviteteve kulturore e sportive. Sot, pas rikonstruksionit të plotë të financuar nga BE-ja, shkolla ofron kushte bashkëkohore me laboratorë modernë, klasa me tabela interaktive, bibliotekë dhe mjedise sportive.</p>
              </div>
            </motion.div>
          </AnimateOnView>
        </div>
      </section>

      {/* ── HISTORY TIMELINE ── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-white" />
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(99,102,241,0.05) 0%, transparent 70%)", filter: "blur(70px)" }} />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateOnView className="text-center mb-16">
            <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block">Kronologjia</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">Historia Jonë</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Momente kyçe që formësuan institucionin tonë përgjatë viteve.</p>
          </AnimateOnView>

          <div className="relative" ref={timelineRef}>
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-blue-100 rounded-full -translate-x-1/2">
              <motion.div className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary to-blue-400 rounded-full origin-top" style={{ scaleY, height: "100%" }} />
            </div>

            <div className="space-y-10">
              {TIMELINE_EVENTS.map((event, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <div key={event.year} className="relative flex items-center group">
                    <div className="absolute left-4 md:left-1/2 w-3.5 h-3.5 rounded-full bg-white border-[3px] border-primary z-10 -translate-x-1/2 group-hover:scale-150 group-hover:border-blue-400 transition-all duration-300 shadow-sm" />
                    <div className={`w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] ml-12 md:ml-0 ${isLeft ? "md:pr-10 md:mr-auto" : "md:pl-10 md:ml-auto"}`}>
                      <AnimateOnView direction={isLeft ? "right" : "left"} delay={0.05}>
                        <motion.div
                          className="rounded-2xl p-6 overflow-hidden"
                          style={{ background: "rgba(255,255,255,0.82)", backdropFilter: "blur(20px)", border: "1px solid rgba(186,215,255,0.5)", boxShadow: "0 8px 32px rgba(37,99,235,0.06)" }}
                          whileHover={{ y: -4, boxShadow: "0 20px 50px rgba(37,99,235,0.12)", borderColor: "rgba(37,99,235,0.25)" }}
                          transition={{ duration: 0.25 }}
                        >
                          <span className="inline-block px-3 py-1 rounded-full bg-primary/8 text-primary font-bold text-xs mb-3">{event.year}</span>
                          <h3 className="text-xl font-display font-bold text-foreground mb-1.5">{event.title}</h3>
                          <p className="text-muted-foreground text-sm leading-relaxed">{event.desc}</p>
                        </motion.div>
                      </AnimateOnView>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[50vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(37,99,235,0.06) 0%, transparent 65%)", filter: "blur(80px)" }} />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateOnView className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block">Parimet Tona</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">Vlerat që na Udhëheqin</h2>
            <p className="text-muted-foreground">Këto shtylla formojnë bazën e çdo vendimi dhe veprimi në institucionin tonë.</p>
          </AnimateOnView>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Award, title: "Ekselencë", color: "bg-primary", glow: "rgba(37,99,235,0.15)", desc: "Aspirojmë vazhdimisht drejt standardeve më të larta në mësimdhënie dhe rezultate akademike, duke prodhuar breza të aftë dhe konkurruese." },
              { icon: Heart, title: "Integritet", color: "bg-blue-500", glow: "rgba(59,130,246,0.15)", desc: "Veprojmë me ndershmëri, transparencë dhe respekt ndaj çdo anëtari të komunitetit tonë shkollor dhe familjet e tyre." },
              { icon: Target, title: "Inovacion", color: "bg-sky-500", glow: "rgba(14,165,233,0.15)", desc: "Përqafojmë metoda moderne të mësimdhënies dhe teknologji të re, duke i përgatitur nxënësit për sfidat e shekullit 21." },
            ].map((item, idx) => (
              <AnimateOnView key={idx} delay={idx * 0.15} direction="up">
                <motion.div
                  className="text-center p-8 rounded-3xl overflow-hidden group relative"
                  style={{ background: "rgba(255,255,255,0.80)", backdropFilter: "blur(24px)", border: "1px solid rgba(186,215,255,0.5)", boxShadow: "0 8px 40px rgba(37,99,235,0.07)" }}
                  whileHover={{ y: -8, boxShadow: `0 28px 70px ${item.glow}` }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.5) 0%, transparent 100%)" }} />
                  <div className={`w-16 h-16 rounded-2xl ${item.color} flex items-center justify-center text-white mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-400 relative z-10`}>
                    <item.icon size={28} />
                  </div>
                  <h3 className="font-display font-bold text-2xl mb-3 text-foreground relative z-10">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm relative z-10">{item.desc}</p>
                </motion.div>
              </AnimateOnView>
            ))}
          </div>
        </div>
      </section>

      {/* ── NOTABLE ALUMNI ── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-white" />
        <div className="absolute bottom-0 left-0 w-[45vw] h-[45vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(37,99,235,0.04) 0%, transparent 70%)", filter: "blur(70px)" }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateOnView className="text-center mb-14 max-w-2xl mx-auto">
            <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block">Personalitete të Njohur</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">Ish-nxenesit me të shquar</h2>
            <p className="text-muted-foreground leading-relaxed">Personalitete të njohura që kanë dalë nga Shkolla e Mesme me Orientim Gjuhësor "Asim Vokshi".</p>
          </AnimateOnView>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {NOTABLE_ALUMNI.map((person, i) => {
              const Icon = person.icon;
              return (
                <AnimateOnView key={i} delay={i * 0.08} direction="up">
                  <motion.div
                    className="rounded-3xl p-7 overflow-hidden group h-full flex flex-col relative"
                    style={{ background: "rgba(255,255,255,0.80)", backdropFilter: "blur(20px)", border: "1px solid rgba(186,215,255,0.5)", boxShadow: "0 8px 32px rgba(37,99,235,0.06)" }}
                    whileHover={{ y: -6, boxShadow: "0 24px 60px rgba(37,99,235,0.13)", borderColor: "rgba(37,99,235,0.22)" }}
                    transition={{ duration: 0.28 }}
                  >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "linear-gradient(135deg, rgba(37,99,235,0.03) 0%, transparent 70%)" }} />
                    <div className="flex items-center gap-4 mb-4 relative z-10">
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                        <Icon size={22} className="text-primary group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-foreground text-base leading-tight group-hover:text-primary transition-colors">{person.name}</h3>
                        <p className="text-primary text-xs font-semibold mt-0.5">{person.role}</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1 relative z-10">{person.desc}</p>
                  </motion.div>
                </AnimateOnView>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
