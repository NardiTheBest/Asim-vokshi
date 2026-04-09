import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Mic2, FlaskConical, BookOpen, Calculator, Camera, Leaf, Feather,
  Trophy, Users, Heart, ChevronRight, Globe, Music
} from "lucide-react";
import { PageTransition } from "@/components/ui/PageTransition";
import { AnimateOnView } from "@/components/ui/AnimateOnView";

const CLUBS = [
  { icon: Mic2, color: "bg-blue-600", title: "Klubi i Debatit", members: 28, freq: "Çdo të martë", desc: "Nxënësit mësohen të argumentojnë, të flasin publikisht dhe të mendojnë kritikisht mbi çështje shoqërore dhe politike." },
  { icon: FlaskConical, color: "bg-emerald-600", title: "Klubi i Shkencave", members: 34, freq: "Çdo të mërkurë", desc: "Eksperimente, pjesëmarrje në olimpiada shkencore kombëtare dhe ndërtim i projekteve inovative STEM." },
  { icon: BookOpen, color: "bg-primary", title: "Klubi i Letërsisë", members: 22, freq: "Çdo të premte", desc: "Diskutime letrare, analiza e veprave, krijim poetik dhe organizim i mbrëmjeve letrare." },
  { icon: Calculator, color: "bg-indigo-600", title: "Klubi i Matematikës", members: 31, freq: "Çdo të hënë", desc: "Zgjidhje problemash, përgatitje për olimpiadën e matematikës dhe trajnim për gara ndërkombëtare." },
  { icon: Camera, color: "bg-sky-500", title: "Klubi i Mediave", members: 18, freq: "Çdo të enjte", desc: "Gazetari shkollore, produksion video, podcast dhe menaxhim i rrjeteve sociale të shkollës." },
  { icon: Leaf, color: "bg-teal-600", title: "Klubi Mjedisor", members: 24, freq: "Çdo dy javë", desc: "Ndërgjegjësim mjedisor, projekte riciklimi, kopshtaria e shkollës dhe aktivitete pastrimi." },
  { icon: Music, color: "bg-blue-400", title: "Klubi i Muzikës", members: 20, freq: "Çdo të martë", desc: "Ansambli shkollor, mësim instrumentesh, dhe përgatitje për spektakle dhe festivale muzikore." },
  { icon: Globe, color: "bg-cyan-600", title: "Klubi i Gjuhëve", members: 26, freq: "Çdo të hënë", desc: "Konversacion i lirë në gjuhë të huaja, filma, muzikë dhe shkëmbim kulturor me studentë europianë." },
];

const SPORTS = [
  { name: "Basketboll", achievements: "Kampionë Kombëtarë 2023", members: 45, desc: "Ekipi i basketbollit ka fituar titullin kombëtar junior tre herë. Stërvitje intensive 4 ditë në javë." },
  { name: "Futboll", achievements: "2-të në Ligën Shkollore 2024", members: 38, desc: "Ekipi i futbollit garon në ligën shkollore kombëtare me rezultate vit pas viti." },
  { name: "Volejboll", achievements: "Finalistë Rajonalë 2024", members: 30, desc: "Ekipe të veçanta për djem dhe vajza, me trajnerë profesionistë dhe turneu të brendshëm." },
  { name: "Atletikë", achievements: "12 Medalje Kombëtare", members: 52, desc: "Programi i atletikës ka prodhuar kampionë kombëtarë në sprint, hedhje dhe kërcim." },
  { name: "Shah", achievements: "1-të në Turneu Kombëtar 2023", members: 20, desc: "Klubi i shahut me historik të shkëlqyer, me dy kampionë kombëtarë individëtarë." },
];

const PROJECTS = [
  {
    title: "Panairi Vjetor i Shkencave",
    date: "Çdo Prill",
    tag: "STEM",
    tagColor: "bg-emerald-100 text-emerald-700",
    desc: "Nxënësit paraqesin projektet e tyre shkencore para jurisë, prindërve dhe komunitetit. Projektet fituese paraqiten në panairet rajonale dhe kombëtare.",
    icon: FlaskConical,
    color: "border-emerald-200",
  },
  {
    title: "Muaji i Arteve",
    date: "Çdo Nëntor",
    tag: "Kulturë",
    tagColor: "bg-blue-100 text-blue-700",
    desc: "Ekspozita pikture, koncerte muzikore, shfaqje teatrale dhe performanca të nxënësve. Ngjarje e madhe që bashkon të gjithë komunitetin shkollor.",
    icon: Feather,
    color: "border-blue-200",
  },
  {
    title: "Projekti i Komunitetit",
    date: "Çdo Qershor",
    tag: "Shoqëri",
    tagColor: "bg-sky-100 text-sky-700",
    desc: "Nxënësit e klasave të 12-ta zhvillojnë projekte sociale për komunitetin e Tiranës: nga ndihma për shtëpitë e fëmijëve deri tek axhendës mjedisore.",
    icon: Heart,
    color: "border-sky-200",
  },
  {
    title: "Shkëmbimi Ndërkombëtar",
    date: "Çdo Tetor",
    tag: "Ndërkombëtar",
    tagColor: "bg-indigo-100 text-indigo-700",
    desc: "Partneritete aktive me shkolla nga Italia, Franca, Gjermani dhe Turqia. Nxënësit zhvillojnë miqësi ndërkombëtare dhe ngushtojnë aftësinë gjuhësore.",
    icon: Globe,
    color: "border-indigo-200",
  },
];

const ACHIEVEMENTS = [
  { num: "12", label: "Olimpiada Kombëtare të Fituara", year: "2024" },
  { num: "3×", label: "Kampionë Basketbolli", year: "2020–2023" },
  { num: "200+", label: "Studentë në Klube Aktive", year: "2024" },
  { num: "8", label: "Projekte Ndërkombëtare", year: "2023–2024" },
];

export default function StudentLife() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="bg-[#dbeafe] py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(186,230,255,0.7),transparent_55%)]" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl mx-auto px-5 sm:px-8 text-center relative z-10"
        >
          <span className="text-primary font-bold tracking-widest uppercase text-xs mb-5 block">Komuniteti Ynë</span>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-5 text-[#0a192f]">Jeta Studentore</h1>
          <div className="w-16 h-1 bg-primary mx-auto mb-7 rounded-full" />
          <p className="text-lg md:text-xl text-slate-600 font-light leading-relaxed max-w-2xl mx-auto">
            Jeta shkollore nuk është vetëm klasa. Klubet, sportet, projektet dhe ngjarjet formojnë personalitete të plota.
          </p>
        </motion.div>

        {/* Achievement strip */}
        <div className="max-w-5xl mx-auto px-5 sm:px-8 mt-16 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {ACHIEVEMENTS.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.6 }}
                className="text-center bg-white border border-blue-200 rounded-2xl py-5 px-3 shadow-sm"
              >
                <p className="text-2xl md:text-3xl font-display font-bold text-primary mb-1">{a.num}</p>
                <p className="text-slate-600 text-xs font-medium leading-snug mb-1">{a.label}</p>
                <p className="text-slate-400 text-[10px] uppercase tracking-wider">{a.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Clubs */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <AnimateOnView className="text-center mb-14 max-w-2xl mx-auto">
            <span className="text-primary text-xs font-bold uppercase tracking-widest mb-3 block">Aktivitete Jashtëkurrikulare</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">Klubet Tona</h2>
            <p className="text-muted-foreground leading-relaxed">
              Mbi 8 klube aktive me mbi 200 anëtarë. Çdo nxënës gjen vendin e vet.
            </p>
          </AnimateOnView>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CLUBS.map((club, i) => {
              const Icon = club.icon;
              return (
                <AnimateOnView key={i} delay={i * 0.07} direction="up">
                  <div className="bg-white border border-blue-100 rounded-3xl p-6 hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-100 transition-all duration-400 group cursor-default h-full flex flex-col">
                    <div className={`w-12 h-12 rounded-2xl ${club.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-400`}>
                      <Icon size={22} />
                    </div>
                    <h3 className="font-display font-bold text-foreground text-base mb-1 group-hover:text-primary transition-colors">{club.title}</h3>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                      <span className="flex items-center gap-1"><Users size={11} /> {club.members} anëtarë</span>
                      <span>·</span>
                      <span>{club.freq}</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1">{club.desc}</p>
                  </div>
                </AnimateOnView>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sports */}
      <section className="py-24 bg-blue-50 border-y border-blue-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <AnimateOnView className="text-center mb-14 max-w-2xl mx-auto">
            <span className="text-primary text-xs font-bold uppercase tracking-widest mb-3 block">Sport & Konkurrencë</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">Sportet Tona</h2>
            <p className="text-muted-foreground leading-relaxed">
              Tradita sportive e Asim Vokshit është e pasur me trofee, kampionë dhe frymë ekipore.
            </p>
          </AnimateOnView>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SPORTS.map((sport, i) => (
              <AnimateOnView key={i} delay={i * 0.1} direction="up">
                <div className="bg-white border border-blue-100 rounded-3xl p-7 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="font-display font-bold text-xl text-foreground group-hover:text-primary transition-colors">{sport.name}</h3>
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <Trophy size={18} />
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{sport.desc}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-blue-100">
                    <span className="text-xs font-bold text-primary bg-primary/8 px-3 py-1 rounded-full">{sport.achievements}</span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Users size={11} /> {sport.members}
                    </span>
                  </div>
                </div>
              </AnimateOnView>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <AnimateOnView className="text-center mb-14 max-w-2xl mx-auto">
            <span className="text-primary text-xs font-bold uppercase tracking-widest mb-3 block">Iniciativa & Projektet</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">Projekte Vjetore</h2>
            <p className="text-muted-foreground leading-relaxed">
              Ngjarje dhe projekte të mëdha që bashkojnë gjithë komunitetin shkollor.
            </p>
          </AnimateOnView>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {PROJECTS.map((proj, i) => {
              const Icon = proj.icon;
              return (
                <AnimateOnView key={i} delay={i * 0.1} direction={i % 2 === 0 ? "left" : "right"}>
                  <div className={`bg-white border-l-4 ${proj.color} border border-blue-100 rounded-3xl p-8 hover:shadow-lg transition-all duration-300 group hover:-translate-y-1`}>
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-blue-50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                        <Icon size={20} className="text-primary" />
                      </div>
                      <div>
                        <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${proj.tagColor}`}>{proj.tag}</span>
                        <h3 className="font-display font-bold text-lg text-foreground mt-2 group-hover:text-primary transition-colors">{proj.title}</h3>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">{proj.desc}</p>
                    <p className="text-xs font-semibold text-primary uppercase tracking-wider">
                      📅 {proj.date}
                    </p>
                  </div>
                </AnimateOnView>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#e8f4fd] relative overflow-hidden border-t border-blue-100">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,rgba(186,230,255,0.45),transparent)]" />
        <div className="max-w-3xl mx-auto px-5 text-center relative z-10">
          <AnimateOnView direction="up">
            <span className="text-primary text-xs font-bold uppercase tracking-widest mb-5 block">Bëhuni Pjesë</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-5 text-[#0a192f]">Gjeni Komunitetin Tuaj</h2>
            <p className="text-slate-600 mb-10 max-w-xl mx-auto leading-relaxed">
              Nga debati deri tek basketbolli, nga panairet shkencore deri tek shkëmbimet ndërkombëtare — ka vend për secilin.
            </p>
            <Link
              href="/kontakt"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-primary text-white font-bold hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/25 transition-all duration-300"
            >
              Na Kontaktoni <ChevronRight size={18} />
            </Link>
          </AnimateOnView>
        </div>
      </section>
    </PageTransition>
  );
}
