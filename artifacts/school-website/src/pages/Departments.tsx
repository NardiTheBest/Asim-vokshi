import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Globe2, ChevronRight, Users, BookOpen, FlaskConical,
  Calculator, BookText, Palette
} from "lucide-react";
import { PageTransition } from "@/components/ui/PageTransition";
import { AnimateOnView } from "@/components/ui/AnimateOnView";

interface Department {
  id: string;
  icon: React.ElementType;
  color: string;
  light: string;
  title: string;
  subtitle: string;
  desc: string;
  head?: string;
  teachers: string[];
}

const LANGUAGE_DEPARTMENTS: Department[] = [
  {
    id: "gjuhe-angleze",
    icon: Globe2,
    color: "bg-blue-600",
    light: "bg-blue-50 text-blue-700 border-blue-100",
    title: "Gjuhë Angleze",
    subtitle: "Departamenti i Gjuhës Angleze",
    desc: "Ofron mësimdhënie intensive të gjuhës angleze me metodologji komunikative dhe përgatitje për certifikime ndërkombëtare. Nxënësit zhvillojnë aftësi të plota gjuhësore.",
    head: "Irena Zaimaj",
    teachers: ["Irena Zaimaj", "Aida Zoto", "Sander Kola", "Alba Gjini", "Etleva Zelo", "Herald Halluli", "Evis Kolani", "Leonora Elezi"],
  },
  {
    id: "gjuhe-gjermane-spanjolle",
    icon: Globe2,
    color: "bg-indigo-600",
    light: "bg-indigo-50 text-indigo-700 border-indigo-100",
    title: "Gjuhë Gjermane & Spanjolle",
    subtitle: "Departamenti i Gjuhës Gjermane & Spanjolle",
    desc: "Mëson gjuhët gjermane dhe spanjolle duke kombinuar aspektet gramatikore, kulturore dhe komunikative. Nxënësit mund të zgjedhin njërën ose të dyja gjuhët sipas planit mësimor.",
    head: "Brunkela Dervishi",
    teachers: ["Brunkela Dervishi", "Valdete Mehmeti", "Grisilda Xhebrahimaj", "Entela Beshaj", "Nertila Buçpapaj", "Danjela Bogdani"],
  },
  {
    id: "gjuhe-italiane-turke-ruse",
    icon: Globe2,
    color: "bg-sky-600",
    light: "bg-sky-50 text-sky-700 border-sky-100",
    title: "Gjuhë Italiane, Turke & Ruse",
    subtitle: "Departamenti i Gjuhëve Italiane, Turke dhe Ruse",
    desc: "Departament me ofertë të gjerë gjuhësore duke mbuluar tri gjuhë me rrënjë dhe tradita të ndryshme. Seksionet dygjuhëshe italisht-shqip janë hapur që nga viti 1998.",
    head: "Eva Pustina",
    teachers: ["Eva Pustina", "Eli Lazri", "Anxhela Angjeli", "Enxhi Shabani", "Holger Protopapa", "Argita Veizi"],
  },
  {
    id: "gjuhe-frenge",
    icon: Globe2,
    color: "bg-cyan-600",
    light: "bg-cyan-50 text-cyan-700 border-cyan-100",
    title: "Gjuhë Frënge",
    subtitle: "Departamenti i Gjuhës Frënge",
    desc: "Gjuha frënge ka qenë pjesë e kurrikulës që nga themelimi i shkollës në 1965. Seksionet dygjuhëshe frëngjisht-shqip u hapën në 1998. Mësimdhënie me fokus komunikim dhe kulturë.",
    head: "Eva Taku",
    teachers: ["Eva Taku", "Blerta Llakaj", "Brunilda Marku", "Vjollca Shurdhi", "Sofilda Teta"],
  },
];

const OTHER_DEPARTMENTS = [
  {
    id: "gjuhe-shqipe",
    icon: BookText,
    color: "bg-primary",
    light: "bg-blue-50 text-primary border-blue-100",
    title: "Gjuhë Shqipe & Letërsi",
    subtitle: "Gjuhë · Letërsi Kombëtare · Letërsi Botërore",
    desc: "Kuptimi i gjuhës shqipe dhe letërsisë kombëtare e botërore është në qendër të formimit kulturor. Nxënësit lexojnë klasikë, analizojnë tekste dhe zhvillojnë shprehi të forta komunikimi.",
    subjects: ["Gjuhë Shqipe", "Letërsi Shqipe", "Letërsi Botërore", "Kompozim"],
  },
  {
    id: "matematike-fizike-informatike",
    icon: Calculator,
    color: "bg-violet-600",
    light: "bg-violet-50 text-violet-700 border-violet-100",
    title: "Matematikë, Fizikë & Informatikë",
    subtitle: "Matematikë · Fizikë · Informatikë",
    desc: "Ndërtojmë mendjen analitike dhe aftësinë logjike. Nxënësit zotërojnë koncepte matematikore të thella dhe mësojnë bazat e programimit dhe shkencës kompjuterike.",
    subjects: ["Matematikë", "Fizikë", "Informatikë & Programim"],
  },
  {
    id: "kimi-biologji",
    icon: FlaskConical,
    color: "bg-emerald-600",
    light: "bg-emerald-50 text-emerald-700 border-emerald-100",
    title: "Kimi-Biologji & Edukim Fizik",
    subtitle: "Biologji · Kimi · Edukim Fizik",
    desc: "Departamenti mbulon shkencat biologjike dhe kimike, duke ofruar mësimdhënie të bazuar në laborator dhe eksperimentim aktiv, si dhe edukimin fizik dhe sportiv.",
    subjects: ["Biologji", "Kimi", "Edukim Fizik & Sport"],
  },
  {
    id: "histori-gjeografi",
    icon: BookOpen,
    color: "bg-amber-600",
    light: "bg-amber-50 text-amber-700 border-amber-100",
    title: "Histori & Gjeografi",
    subtitle: "Histori · Gjeografi · Shkencat Shoqërore",
    desc: "Shkencat shoqërore formojnë qytetarë të vetëdijshëm. Nxënësit studiojnë historinë e Shqipërisë dhe botës, gjeografinë dhe zhvillojnë mendim kritik.",
    subjects: ["Histori e Shqipërisë & Botës", "Gjeografi", "Shkencat Shoqërore"],
  },
  {
    id: "shkencat-sociale",
    icon: Users,
    color: "bg-rose-500",
    light: "bg-rose-50 text-rose-700 border-rose-100",
    title: "Shkencat Sociale",
    subtitle: "Filozofi · Psikologji · Sociologji · Ekonomi",
    desc: "Nga viti 2004, kurrikula u pasurua me lëndë si psikologjia. Departamenti mbulon filozofinë, psikologjinë dhe shkencat sociale duke formuar mendim kritik dhe empati sociale.",
    subjects: ["Filozofi", "Psikologji", "Sociologji", "Ekonomi"],
  },
  {
    id: "arte",
    icon: Palette,
    color: "bg-pink-500",
    light: "bg-pink-50 text-pink-700 border-pink-100",
    title: "Arte & Muzikë",
    subtitle: "Arte Figurative · Muzikë · Shprehje Krijuese",
    desc: "Kreativiteti është po aq i rëndësishëm sa aftësitë akademike. Departamenti ofron mësimdhënie artistike dhe muzikore që frymëzon shprehjen kreative të çdo nxënësi.",
    subjects: ["Arte Figurative", "Muzikë & Ansambël", "Shprehje Krijuese"],
  },
];

export default function Departments() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="bg-[#dbeafe] py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(186,230,255,0.7),transparent_55%)]" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl mx-auto px-5 sm:px-8 text-center relative z-10"
        >
          <span className="text-primary font-bold tracking-widest uppercase text-xs mb-5 block">Oferta Akademike</span>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-5 leading-tight text-[#0a192f]">Departamentet</h1>
          <div className="w-16 h-1 bg-primary mx-auto mb-7 rounded-full" />
          <p className="text-lg md:text-xl text-slate-600 font-light leading-relaxed max-w-2xl mx-auto">
            Departamente gjuhësore dhe shkollore me mësues të kualifikuar dhe tradita akademike të pasura.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto px-5 sm:px-8 mt-14 grid grid-cols-3 gap-4 relative z-10">
          {[
            { n: "4", l: "Departamente Gjuhësore" },
            { n: "6", l: "Departamente Tjera" },
            { n: "29+", l: "Mësues Gjuhë" },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
              className="text-center bg-white border border-blue-200 rounded-2xl py-5 px-3 shadow-sm"
            >
              <p className="text-3xl md:text-4xl font-display font-bold text-primary mb-1">{s.n}</p>
              <p className="text-slate-500 text-xs uppercase tracking-widest font-medium">{s.l}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Language Departments (with real teachers) */}
      <section className="py-20 bg-white border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <AnimateOnView className="text-center mb-12 max-w-2xl mx-auto">
            <span className="text-primary text-xs font-bold uppercase tracking-widest mb-3 block">Fokusi Kryesor</span>
            <h2 className="text-4xl font-display font-bold text-foreground mb-3">Departamentet Gjuhësore</h2>
            <p className="text-muted-foreground leading-relaxed">
              Si shkollë me orientim gjuhësor, ofrojmë katër departamente të specializuara me mësues të kualifikuar.
            </p>
          </AnimateOnView>

          <div className="space-y-8">
            {LANGUAGE_DEPARTMENTS.map((dept, idx) => {
              const Icon = dept.icon;
              const isEven = idx % 2 === 0;
              return (
                <AnimateOnView key={dept.id} direction={isEven ? "left" : "right"} delay={0.05}>
                  <div className="bg-white rounded-3xl border border-blue-100 shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300">
                    <div className={`flex flex-col lg:flex-row ${!isEven ? "lg:flex-row-reverse" : ""}`}>
                      {/* Color panel */}
                      <div className={`lg:w-5/12 p-8 lg:p-10 ${dept.color} flex flex-col justify-between min-h-[260px]`}>
                        <div>
                          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mb-5">
                            <Icon size={24} className="text-white" />
                          </div>
                          <h2 className="text-2xl font-display font-bold text-white mb-1">{dept.title}</h2>
                          <p className="text-white/70 text-xs font-medium mb-4 uppercase tracking-wider">{dept.subtitle}</p>
                          <p className="text-white/85 text-sm leading-relaxed">{dept.desc}</p>
                        </div>
                        <div className="mt-6 pt-5 border-t border-white/20">
                          <p className="text-white/60 text-[10px] uppercase tracking-wider mb-1">Shef/e Departamenti</p>
                          <p className="text-white font-bold text-sm">{dept.head}</p>
                        </div>
                      </div>

                      {/* Teachers list */}
                      <div className="lg:w-7/12 p-8 lg:p-10">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-5">Stafi Mësimor</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {dept.teachers.map((teacher, ti) => {
                            const initials = teacher.split(" ").map(n => n[0]).slice(0, 2).join("");
                            const isHead = teacher === dept.head;
                            return (
                              <div key={ti} className={`flex items-center gap-3 p-3 rounded-xl border transition-colors ${isHead ? "bg-blue-50 border-blue-200" : "bg-white border-blue-50 hover:border-blue-100"}`}>
                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-100 to-[#dbeafe] flex items-center justify-center text-primary font-bold text-xs shrink-0 border border-blue-200">
                                  {initials}
                                </div>
                                <div className="min-w-0">
                                  <p className="font-semibold text-foreground text-sm leading-tight truncate">{teacher}</p>
                                  {isHead && <p className="text-[10px] text-primary font-bold uppercase tracking-wide">Shef/e Departamenti</p>}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </AnimateOnView>
              );
            })}
          </div>
        </div>
      </section>

      {/* Other Departments */}
      <section className="py-20 bg-blue-50/50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <AnimateOnView className="text-center mb-12 max-w-2xl mx-auto">
            <span className="text-primary text-xs font-bold uppercase tracking-widest mb-3 block">Departamente të tjera</span>
            <h2 className="text-4xl font-display font-bold text-foreground mb-3">Departamentet Shkollore</h2>
            <p className="text-muted-foreground leading-relaxed">
              Mbështetja e plotë kurrikulare me departamente të shkencat, arteve dhe shkencave sociale.
            </p>
          </AnimateOnView>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OTHER_DEPARTMENTS.map((dept, i) => {
              const Icon = dept.icon;
              return (
                <AnimateOnView key={dept.id} delay={i * 0.08} direction="up">
                  <div className="bg-white rounded-3xl border border-blue-100 shadow-sm overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group h-full flex flex-col">
                    <div className={`${dept.color} p-6`}>
                      <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center mb-3">
                        <Icon size={20} className="text-white" />
                      </div>
                      <h3 className="text-lg font-display font-bold text-white mb-1">{dept.title}</h3>
                      <p className="text-white/70 text-xs">{dept.subtitle}</p>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <p className="text-muted-foreground text-sm leading-relaxed mb-5">{dept.desc}</p>
                      <div className="mt-auto flex flex-wrap gap-2">
                        {dept.subjects.map((s, si) => (
                          <span key={si} className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${dept.light}`}>{s}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </AnimateOnView>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#e8f4fd] relative overflow-hidden border-t border-blue-100">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(186,230,255,0.4),transparent)]" />
        <div className="max-w-3xl mx-auto px-5 text-center relative z-10">
          <AnimateOnView direction="up">
            <span className="text-primary text-xs font-bold uppercase tracking-widest mb-5 block">Stafi Pedagogjik</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-5 text-[#0a192f]">Takoni Mësuesit Tanë</h2>
            <p className="text-slate-600 mb-10 max-w-xl mx-auto leading-relaxed">
              Pedagogët e Shkollës "Asim Vokshi" janë profesionistë të dedikuar me eksperiencë të gjatë mësimdhënie.
            </p>
            <Link
              href="/stafi"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-primary text-white font-bold hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/25 transition-all duration-300"
            >
              Shihni Stafin e Plotë <ChevronRight size={18} />
            </Link>
          </AnimateOnView>
        </div>
      </section>
    </PageTransition>
  );
}
