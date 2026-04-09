import { motion } from "framer-motion";
import { Link } from "wouter";
import { Calendar as CalendarIcon, Clock, MapPin, ChevronRight, GraduationCap, FlaskConical, Music, Trophy, Globe, BookOpen } from "lucide-react";
import { PageTransition } from "@/components/ui/PageTransition";
import { AnimateOnView } from "@/components/ui/AnimateOnView";

type EventType = "akademik" | "kulturor" | "sportiv" | "ndërkombëtar" | "shkolla";

const EVENT_COLORS: Record<EventType, { bg: string; text: string; dot: string; border: string }> = {
  akademik: { bg: "bg-blue-50", text: "text-primary", dot: "bg-primary", border: "border-blue-200" },
  kulturor: { bg: "bg-sky-50", text: "text-sky-700", dot: "bg-sky-500", border: "border-sky-200" },
  sportiv: { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500", border: "border-amber-200" },
  ndërkombëtar: { bg: "bg-indigo-50", text: "text-indigo-700", dot: "bg-indigo-500", border: "border-indigo-200" },
  shkolla: { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500", border: "border-emerald-200" },
};

const EVENT_ICONS: Record<EventType, React.ElementType> = {
  akademik: BookOpen,
  kulturor: Music,
  sportiv: Trophy,
  ndërkombëtar: Globe,
  shkolla: GraduationCap,
};

interface SchoolEvent {
  date: string; month: string; day: string; title: string; desc: string;
  time?: string; location?: string; type: EventType; highlight?: boolean;
}

const EVENTS: SchoolEvent[] = [
  { date: "01 Shtator 2025", month: "SHTATOR", day: "01", title: "Fillimi i Vitit Shkollor 2025–2026", desc: "Ceremonia solemne e hapjes dhe mirëpritja e nxënësve të rinj dhe të vjetër.", time: "09:00", location: "Oborri i Shkollës", type: "shkolla", highlight: true },
  { date: "10 Shtator 2025", month: "SHTATOR", day: "10", title: "Takimi i Parë i Prindërve", desc: "Prindërit takojnë mësuesit kujdestarë dhe marrin informacion për vitin shkollor.", time: "18:00", location: "Aula Magna", type: "shkolla" },
  { date: "20 Shtator 2025", month: "SHTATOR", day: "20", title: "Ditë Sportive – Fillimi i Sezonit", desc: "Garat e para të brendshme për futboll, basketboll dhe volejboll.", time: "10:00", location: "Palestra & Fusha Sportive", type: "sportiv" },
  { date: "10 Tetor 2025", month: "TETOR", day: "10", title: "Shkëmbimi Ndërkombëtar – Italiane Vijnë", desc: "Ardhja e 20 nxënësve partnerë nga Liceo Classico di Bologna, Italia.", time: "14:00", location: "Shkolla", type: "ndërkombëtar", highlight: true },
  { date: "15 Tetor 2025", month: "TETOR", day: "15", title: "Olimpiada e Matematikës – Raundi i Parë", desc: "Gara e parë zgjedhore e matematikës për klasat 10–12.", time: "09:00", location: "Salla 101", type: "akademik" },
  { date: "28 Tetor 2025", month: "TETOR", day: "28", title: "Dita e Flamurit – Festë Kombëtare", desc: "Ceremonia kushtuar pavarësisë shqiptare me program artistik.", time: "11:00", location: "Aula Magna", type: "kulturor" },
  { date: "05 Nëntor 2025", month: "NËNTOR", day: "05", title: "Muaji i Arteve – Hapja", desc: "Fillimi i muajit kulturor me ekspozitë pikture dhe instalacione vizuale nga klasa 11–12.", time: "16:00", location: "Halli i Ekspozitës", type: "kulturor", highlight: true },
  { date: "15 Nëntor 2025", month: "NËNTOR", day: "15", title: "Koncerti i Muzikës", desc: "Performanca e ansambleve vokalinstrumentale dhe edicioni i tretë i Festivalit Muzikor Shkollor.", time: "19:00", location: "Aula Magna", type: "kulturor" },
  { date: "22 Nëntor 2025", month: "NËNTOR", day: "22", title: "Turne i Basketbollit – Ligja Shkollore", desc: "Ndeshjet e fazës grupore të Ligës Kombëtare Shkollore.", time: "15:00", location: "Palestra Sportive", type: "sportiv" },
  { date: "08 Dhjetor 2025", month: "DHJETOR", day: "08", title: "Provime të Gjysmëvitit – Fillimi", desc: "Provo të parin: Matematikë, Fizikë, Kimi. Orari i plotë në tabelën e shpalljes.", time: "08:00", location: "Të gjitha salat", type: "akademik", highlight: true },
  { date: "18 Dhjetor 2025", month: "DHJETOR", day: "18", title: "Darka e Fundvitit", desc: "Ceremonia e shpërndarjes së çmimeve të gjysmëvitit dhe programi festiv.", time: "19:00", location: "Restorant Pallati i Kongreseve", type: "shkolla" },
  { date: "22 Dhjetor 2025", month: "DHJETOR", day: "22", title: "Fillimi i Pushimeve Dimërore", desc: "Pushimet dimërore deri më 12 Janar 2026.", time: "", location: "", type: "shkolla" },
  { date: "13 Janar 2026", month: "JANAR", day: "13", title: "Rifillimi pas Pushimeve", desc: "Mësimi rifillohet sipas orarit normal. Temat mbarë-semestrale rifillojnë.", time: "08:00", location: "Shkolla", type: "shkolla" },
  { date: "20 Janar 2026", month: "JANAR", day: "20", title: "Olimpiada e Kimisë", desc: "Faza rajonale e olimpiadës kombëtare të kimisë për klasat 11–12.", time: "09:00", location: "Salla 205 – Lab Kimie", type: "akademik" },
  { date: "10 Shkurt 2026", month: "SHKURT", day: "10", title: "Mbrëmja e Letërsisë", desc: "Klubi i Letërsisë organizon mbrëmje poetike me lexime nga vepra të reja studentore.", time: "18:00", location: "Halli Kryesor", type: "kulturor" },
  { date: "24 Shkurt 2026", month: "SHKURT", day: "24", title: "Kampionati i Shahut", desc: "Turne i hapur i shahut me çmim vjetor. Pjesëmarrës nga shkolla partnerë.", time: "10:00", location: "Salla 102", type: "sportiv" },
  { date: "03 Mars 2026", month: "MARS", day: "03", title: "Provime Provuese të Maturës", desc: "Simulim i plotë i provimeve të maturës shtetërore për nxënësit e klasës 12.", time: "08:00", location: "Të gjitha salat", type: "akademik", highlight: true },
  { date: "20 Mars 2026", month: "MARS", day: "20", title: "Dita e Pranverës – Aktivitete Shkollore", desc: "Gara sportive, picnikë dhe aktivitete jashtë shkollës me klube të ndryshme.", time: "09:00", location: "Parku Rinia", type: "shkolla" },
  { date: "10 Prill 2026", month: "PRILL", day: "10", title: "Panairi Vjetor i Shkencave", desc: "Nxënësit paraqesin projektet STEM para jurisë. Projektet fituese shkojnë në nivel kombëtar.", time: "10:00", location: "Oborri & Hallet e Shkollës", type: "akademik", highlight: true },
  { date: "22 Prill 2026", month: "PRILL", day: "22", title: "Dita e Tokës – Aksion Mjedisor", desc: "Klubi Mjedisor organizon pastrim, mbjellëje pemësh dhe ndërgjegjësim.", time: "09:00", location: "Zona rreth shkollës", type: "shkolla" },
  { date: "04 Maj 2026", month: "MAJ", day: "04", title: "Matura Shtetërore – Gjeografi", desc: "Provimi i parë i maturës shtetërore. Hyrja 30 minuta para fillimit.", time: "09:00", location: "Qendra e Provimeve", type: "akademik" },
  { date: "11 Maj 2026", month: "MAJ", day: "11", title: "Matura Shtetërore – Matematikë", desc: "Provimi i dytë i maturës shtetërore.", time: "09:00", location: "Qendra e Provimeve", type: "akademik" },
  { date: "18 Maj 2026", month: "MAJ", day: "18", title: "Matura Shtetërore – Gjuhë Shqipe", desc: "Provimi i tretë i maturës shtetërore.", time: "09:00", location: "Qendra e Provimeve", type: "akademik" },
  { date: "05 Qershor 2026", month: "QERSHOR", day: "05", title: "Ceremonia e Diplomimit – Klasa 12", desc: "Ceremonia solemne e dorëzimit të diplomave të maturës. Festë me prindër dhe staf.", time: "18:00", location: "Aula Magna & Oborri", type: "shkolla", highlight: true },
  { date: "15 Qershor 2026", month: "QERSHOR", day: "15", title: "Projekti i Komunitetit 2026", desc: "Nxënësit e klasave 10–11 prezantojnë projektet sociale për komunitetin.", time: "10:00", location: "Bashkia e Tiranës", type: "ndërkombëtar" },
  { date: "20 Qershor 2026", month: "QERSHOR", day: "20", title: "Mbyllja Zyrtare e Vitit Shkollor", desc: "Ceremonia e mbylljes me shpërndarje çmimesh akademike, sportive dhe kulturore.", time: "11:00", location: "Aula Magna", type: "shkolla", highlight: true },
];

const MONTHS = [...new Set(EVENTS.map(e => e.month))];

const LEGEND: Array<{ type: EventType; label: string }> = [
  { type: "akademik", label: "Akademik" },
  { type: "kulturor", label: "Kulturor" },
  { type: "sportiv", label: "Sportiv" },
  { type: "ndërkombëtar", label: "Ndërkombëtar" },
  { type: "shkolla", label: "Shkolla" },
];

export default function Calendar() {
  return (
    <PageTransition>
      {/* ── HERO ── */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#060e1f] via-[#091828] to-[#0d2040]" />
        <div className="absolute top-[-5%] left-[5%] w-[45vw] h-[45vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(59,130,246,0.18) 0%, transparent 65%)", filter: "blur(70px)" }} />
        <div className="absolute bottom-[-5%] right-[8%] w-[35vw] h-[35vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(99,102,241,0.14) 0%, transparent 65%)", filter: "blur(55px)" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#060e1f]/40 z-[1]" />

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut" }} className="max-w-4xl mx-auto px-5 sm:px-8 text-center relative z-10">
          <span className="text-white/40 font-bold tracking-[0.3em] uppercase text-xs mb-5 block">Viti Akademik 2025–2026</span>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-5 text-white" style={{ textShadow: "0 0 60px rgba(99,140,255,0.3)" }}>Kalendari</h1>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent mx-auto mb-7" />
          <p className="text-lg md:text-xl text-white/55 font-light leading-relaxed max-w-2xl mx-auto">
            Ngjarje akademike, kulturore, sportive dhe ndërkombëtare të planifikuara gjatë vitit shkollor.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto px-5 sm:px-8 mt-10 relative z-10">
          <div className="flex flex-wrap justify-center gap-3">
            {LEGEND.map(l => {
              const c = EVENT_COLORS[l.type];
              return (
                <span key={l.type} className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium" style={{ background: "rgba(255,255,255,0.10)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.14)", color: "rgba(255,255,255,0.75)" }}>
                  <span className={`w-2 h-2 rounded-full ${c.dot}`} />
                  {l.label}
                </span>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CALENDAR EVENTS ── */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/40" />
        <div className="absolute top-0 right-0 w-[35vw] h-[35vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(37,99,235,0.05) 0%, transparent 70%)", filter: "blur(70px)" }} />
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          {MONTHS.map((month, mi) => {
            const monthEvents = EVENTS.filter(e => e.month === month);
            return (
              <AnimateOnView key={month} delay={mi * 0.04} direction="up">
                <div className="mb-10">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/25">
                        <CalendarIcon size={18} className="text-white" />
                      </div>
                      <h2 className="text-xl font-display font-bold text-foreground">{month}</h2>
                    </div>
                    <div className="flex-1 h-px bg-gradient-to-r from-blue-200/60 to-transparent" />
                    <span className="text-xs text-muted-foreground font-medium">{monthEvents.length} ngjarje</span>
                  </div>

                  <div className="space-y-3">
                    {monthEvents.map((ev, ei) => {
                      const colors = EVENT_COLORS[ev.type];
                      const Icon = EVENT_ICONS[ev.type];
                      return (
                        <motion.div
                          key={ei}
                          className={`flex gap-4 rounded-2xl p-4 ${ev.highlight ? "ring-1 ring-primary/15" : ""}`}
                          style={{
                            background: ev.highlight ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.78)",
                            backdropFilter: "blur(20px)",
                            border: ev.highlight ? "1px solid rgba(37,99,235,0.20)" : "1px solid rgba(186,215,255,0.45)",
                            boxShadow: ev.highlight ? "0 4px 24px rgba(37,99,235,0.08)" : "0 2px 12px rgba(37,99,235,0.04)",
                          }}
                          whileHover={{ y: -2, boxShadow: "0 12px 40px rgba(37,99,235,0.10)" }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="shrink-0 w-14 flex flex-col items-center justify-center rounded-xl py-2 text-center" style={{ background: "rgba(239,246,255,0.8)", border: "1px solid rgba(186,215,255,0.5)" }}>
                            <span className="text-2xl font-display font-bold text-primary leading-none">{ev.day}</span>
                            <span className="text-[9px] uppercase tracking-widest text-slate-400 font-medium mt-0.5">{ev.month.slice(0, 3)}</span>
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3 mb-1.5">
                              <div className="flex items-center gap-2 flex-wrap">
                                {ev.highlight && (
                                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/8 text-primary border border-primary/15">
                                    Kryesor
                                  </span>
                                )}
                                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${colors.bg} ${colors.text} ${colors.border}`}>
                                  {ev.type}
                                </span>
                              </div>
                              <div className={`w-8 h-8 rounded-lg ${colors.bg} flex items-center justify-center shrink-0 border ${colors.border}`}>
                                <Icon size={14} className={colors.text} />
                              </div>
                            </div>
                            <h3 className="font-bold text-foreground text-sm mb-1 leading-snug">{ev.title}</h3>
                            <p className="text-muted-foreground text-xs leading-relaxed mb-2">{ev.desc}</p>
                            <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                              {ev.time && <span className="flex items-center gap-1"><Clock size={10} /> {ev.time}</span>}
                              {ev.location && <span className="flex items-center gap-1"><MapPin size={10} /> {ev.location}</span>}
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </AnimateOnView>
            );
          })}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-white" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[50vw] h-[30vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(37,99,235,0.05) 0%, transparent 70%)", filter: "blur(60px)" }} />
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimateOnView direction="left">
              <motion.div
                className="rounded-3xl p-8 group"
                style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(24px)", border: "1px solid rgba(186,215,255,0.5)", boxShadow: "0 8px 40px rgba(37,99,235,0.08)" }}
                whileHover={{ y: -4, boxShadow: "0 20px 60px rgba(37,99,235,0.13)" }}
                transition={{ duration: 0.25 }}
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <CalendarIcon size={22} className="text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display font-bold text-xl mb-3 text-foreground group-hover:text-primary transition-colors">Shihni Orarin e Plotë</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">Orari i plotë i lëndëve dhe ngjarjeve per çdo klasë është disponibël tek sekretaria e shkollës.</p>
                <Link href="/kontakt">
                  <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl font-bold text-sm hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer">
                    Kontaktoni Sekretarinë <ChevronRight size={16} />
                  </div>
                </Link>
              </motion.div>
            </AnimateOnView>

            <AnimateOnView direction="right">
              <motion.div
                className="rounded-3xl p-8 group"
                style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(24px)", border: "1px solid rgba(186,215,255,0.5)", boxShadow: "0 8px 40px rgba(37,99,235,0.08)" }}
                whileHover={{ y: -4, boxShadow: "0 20px 60px rgba(37,99,235,0.13)" }}
                transition={{ duration: 0.25 }}
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <GraduationCap size={22} className="text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display font-bold text-xl mb-3 text-foreground group-hover:text-primary transition-colors">Regjistrimet 2025–2026</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">Regjistrimet për vitin e ri akademik janë të hapura. Dokumentacioni kërkohet deri më 30 Korrik 2025.</p>
                <Link href="/kontakt">
                  <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-[hsl(216,61%,40%)] text-white rounded-xl font-bold text-sm hover:-translate-y-0.5 hover:shadow-lg shadow-primary/20 transition-all cursor-pointer">
                    Apliko Tani <ChevronRight size={16} />
                  </div>
                </Link>
              </motion.div>
            </AnimateOnView>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
