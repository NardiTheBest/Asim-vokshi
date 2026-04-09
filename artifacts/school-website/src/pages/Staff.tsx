import { useState, useMemo } from "react";
import { Search, Users, Shield, Briefcase } from "lucide-react";
import { PageTransition } from "@/components/ui/PageTransition";
import { AnimateOnView } from "@/components/ui/AnimateOnView";
import { motion, AnimatePresence } from "framer-motion";

interface StaffMember {
  id: string;
  name: string;
  role: string;
  department: string;
  isHead?: boolean;
}

const MANAGEMENT: StaffMember[] = [
  { id: "m1", name: "Marsida Jarani", role: "Drejtore", department: "Drejtoria" },
  { id: "m2", name: "Mirela Reqica", role: "Zëvendësdrejtore", department: "Drejtoria" },
  { id: "m3", name: "Rovena Jani", role: "Zëvendësdrejtore", department: "Drejtoria" },
  { id: "m4", name: "Jorida Braushi", role: "Psikologe", department: "Shërbimi Psikosocial" },
  { id: "m5", name: "Jonila Llabani", role: "Punonjëse Sociale", department: "Shërbimi Psikosocial" },
  { id: "m6", name: "Ajda Leknikaj", role: "Koordinatore e Sigurimit të Cilësisë", department: "Koordinim" },
  { id: "m7", name: "Olta Barbullushi", role: "Koordinatore e Këshillimit të Karrierës", department: "Koordinim" },
  { id: "m8", name: "Slementina Musabelliu", role: "Oficere Sigurie", department: "Sigurie" },
];

const SECRETARIES: StaffMember[] = [
  { id: "s1", name: "Greda Stefo", role: "Sekretare", department: "Administrata" },
  { id: "s2", name: "Klea Kasa", role: "Sekretare", department: "Administrata" },
  { id: "s3", name: "Klodiana Malluta", role: "Sekretare", department: "Administrata" },
];

const SUPPORT_STAFF: StaffMember[] = [
  { id: "su1", name: "E. Isufi", role: "Staf Ndihmës", department: "Staf Ndihmës" },
  { id: "su2", name: "S. Mema", role: "Staf Ndihmës", department: "Staf Ndihmës" },
  { id: "su3", name: "A. Bulku", role: "Staf Ndihmës", department: "Staf Ndihmës" },
  { id: "su4", name: "V. Forgali", role: "Staf Ndihmës", department: "Staf Ndihmës" },
  { id: "su5", name: "R. Qendro", role: "Staf Ndihmës", department: "Staf Ndihmës" },
  { id: "su6", name: "S. Dapi", role: "Staf Ndihmës", department: "Staf Ndihmës" },
  { id: "su7", name: "M. Hakcani", role: "Staf Ndihmës", department: "Staf Ndihmës" },
];

const TEACHERS: StaffMember[] = [
  { id: "t1", name: "Irena Zaimaj", role: "Mësuese Gjuhe Angleze", department: "Gjuhë Angleze", isHead: true },
  { id: "t2", name: "Aida Zoto", role: "Mësuese Gjuhe Angleze", department: "Gjuhë Angleze" },
  { id: "t3", name: "Sander Kola", role: "Mësues Gjuhe Angleze", department: "Gjuhë Angleze" },
  { id: "t4", name: "Alba Gjini", role: "Mësuese Gjuhe Angleze", department: "Gjuhë Angleze" },
  { id: "t5", name: "Etleva Zelo", role: "Mësuese Gjuhe Angleze", department: "Gjuhë Angleze" },
  { id: "t6", name: "Herald Halluli", role: "Mësues Gjuhe Angleze", department: "Gjuhë Angleze" },
  { id: "t7", name: "Evis Kolani", role: "Mësuese Gjuhe Angleze", department: "Gjuhë Angleze" },
  { id: "t8", name: "Leonora Elezi", role: "Mësuese Gjuhe Angleze", department: "Gjuhë Angleze" },
  { id: "t9", name: "Brunkela Dervishi", role: "Mësuese Gjuhe Gjermane", department: "Gjuhë Gjermane & Spanjolle", isHead: true },
  { id: "t10", name: "Valdete Mehmeti", role: "Mësuese Gjuhe Gjermane/Spanjolle", department: "Gjuhë Gjermane & Spanjolle" },
  { id: "t11", name: "Grisilda Xhebrahimaj", role: "Mësuese Gjuhe Gjermane/Spanjolle", department: "Gjuhë Gjermane & Spanjolle" },
  { id: "t12", name: "Entela Beshaj", role: "Mësuese Gjuhe Gjermane/Spanjolle", department: "Gjuhë Gjermane & Spanjolle" },
  { id: "t13", name: "Nertila Buçpapaj", role: "Mësuese Gjuhe Gjermane/Spanjolle", department: "Gjuhë Gjermane & Spanjolle" },
  { id: "t14", name: "Danjela Bogdani", role: "Mësuese Gjuhe Gjermane/Spanjolle", department: "Gjuhë Gjermane & Spanjolle" },
  { id: "t15", name: "Eva Pustina", role: "Mësuese Gjuhe Italiane", department: "Gjuhë Italiane, Turke & Ruse", isHead: true },
  { id: "t16", name: "Eli Lazri", role: "Mësuese Gjuhe Italiane/Turke/Ruse", department: "Gjuhë Italiane, Turke & Ruse" },
  { id: "t17", name: "Anxhela Angjeli", role: "Mësuese Gjuhe Italiane/Turke/Ruse", department: "Gjuhë Italiane, Turke & Ruse" },
  { id: "t18", name: "Enxhi Shabani", role: "Mësuese Gjuhe Italiane/Turke/Ruse", department: "Gjuhë Italiane, Turke & Ruse" },
  { id: "t19", name: "Holger Protopapa", role: "Mësues Gjuhe Italiane/Turke/Ruse", department: "Gjuhë Italiane, Turke & Ruse" },
  { id: "t20", name: "Argita Veizi", role: "Mësuese Gjuhe Italiane/Turke/Ruse", department: "Gjuhë Italiane, Turke & Ruse" },
  { id: "t21", name: "Eva Taku", role: "Mësuese Gjuhe Frënge", department: "Gjuhë Frënge", isHead: true },
  { id: "t22", name: "Blerta Llakaj", role: "Mësuese Gjuhe Frënge", department: "Gjuhë Frënge" },
  { id: "t23", name: "Brunilda Marku", role: "Mësuese Gjuhe Frënge", department: "Gjuhë Frënge" },
  { id: "t24", name: "Vjollca Shurdhi", role: "Mësuese Gjuhe Frënge", department: "Gjuhë Frënge" },
  { id: "t25", name: "Sofilda Teta", role: "Mësuese Gjuhe Frënge", department: "Gjuhë Frënge" },
];

const SUPPORT_TEACHERS: StaffMember[] = [
  { id: "st1", name: "Alma Lulja", role: "Mësuese Ndihmëse", department: "Mësues Ndihmës" },
  { id: "st2", name: "Juxhin Bozhiqi", role: "Mësues Ndihmës", department: "Mësues Ndihmës" },
  { id: "st3", name: "Kimete Hidri", role: "Mësuese Ndihmëse", department: "Mësues Ndihmës" },
  { id: "st4", name: "Sueda Sulmina", role: "Mësuese Ndihmëse", department: "Mësues Ndihmës" },
];

const ALL_DEPARTMENTS = [
  "Gjuhë Angleze",
  "Gjuhë Gjermane & Spanjolle",
  "Gjuhë Italiane, Turke & Ruse",
  "Gjuhë Frënge",
  "Drejtoria",
  "Administrata",
];

function MemberCard({ member }: { member: StaffMember }) {
  const initials = member.name.split(" ").map(n => n[0]).slice(0, 2).join("");
  return (
    <motion.div
      className="rounded-3xl p-6 text-center group relative overflow-hidden"
      style={{ background: "rgba(255,255,255,0.82)", backdropFilter: "blur(20px)", border: "1px solid rgba(186,215,255,0.5)", boxShadow: "0 4px 20px rgba(37,99,235,0.06)" }}
      whileHover={{ y: -5, boxShadow: "0 20px 50px rgba(37,99,235,0.12)", borderColor: "rgba(37,99,235,0.22)" }}
      transition={{ duration: 0.25 }}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "linear-gradient(135deg, rgba(37,99,235,0.03) 0%, transparent 70%)" }} />
      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-[#dbeafe] flex items-center justify-center text-primary font-display font-bold text-xl mx-auto mb-4 border-2 border-blue-200/70 group-hover:border-primary transition-colors relative z-10">
        {initials}
      </div>
      <h3 className="font-display font-bold text-foreground text-sm mb-1 group-hover:text-primary transition-colors leading-snug relative z-10">{member.name}</h3>
      <p className="text-primary text-xs font-semibold mb-2 leading-snug relative z-10">{member.role}</p>
      <span className="inline-block px-2.5 py-1 rounded-full bg-blue-50/80 text-primary text-[10px] font-medium border border-blue-100/60 relative z-10">
        {member.department}
      </span>
      {member.isHead && (
        <span className="block mt-2 text-[10px] font-bold uppercase tracking-wider text-amber-600 bg-amber-50/80 border border-amber-100/60 rounded-full px-2.5 py-0.5 relative z-10">
          Shef/e Departamenti
        </span>
      )}
    </motion.div>
  );
}

export default function Staff() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDept, setSelectedDept] = useState<string>("");

  const allStaff = useMemo(() => [...MANAGEMENT, ...TEACHERS, ...SUPPORT_TEACHERS, ...SECRETARIES, ...SUPPORT_STAFF], []);

  const filteredStaff = useMemo(() => {
    let list = allStaff;
    if (selectedDept) list = list.filter(s => s.department === selectedDept);
    if (searchTerm) list = list.filter(s =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.department.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return list;
  }, [allStaff, selectedDept, searchTerm]);

  const showingAll = !searchTerm && !selectedDept;

  return (
    <PageTransition>
      {/* ── HERO ── */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-[#060e1f] via-[#091828] to-[#0d2040]" />
        <div className="absolute top-[-5%] right-[5%] w-[45vw] h-[45vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(59,130,246,0.18) 0%, transparent 65%)", filter: "blur(70px)" }} />
        <div className="absolute bottom-[-5%] left-[8%] w-[30vw] h-[30vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(99,102,241,0.14) 0%, transparent 65%)", filter: "blur(55px)" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#060e1f]/50 z-[1]" />

        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-white/80 mx-auto mb-6" style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.12)" }}>
              <Users size={32} />
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6" style={{ textShadow: "0 0 60px rgba(99,140,255,0.3)" }}>Stafi Pedagogjik</h1>
            <p className="text-xl text-white/50 font-light leading-relaxed max-w-3xl mx-auto">
              Stafi i dedikuar i Shkollës "Asim Vokshi" — drejtoria, mësuesit e departamenteve gjuhësore dhe administrata.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── SEARCH & FILTER ── */}
      <div className="sticky top-[72px] z-40 py-4" style={{ background: "rgba(255,255,255,0.88)", backdropFilter: "blur(24px)", borderBottom: "1px solid rgba(186,215,240,0.5)", boxShadow: "0 4px 24px rgba(37,99,235,0.06)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={20} />
              <input
                type="text"
                placeholder="Kërko emër ose rol..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all font-medium text-sm"
                style={{ background: "rgba(239,246,255,0.8)", border: "1px solid rgba(186,215,255,0.6)" }}
              />
            </div>
            <div className="w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
              <div className="flex items-center gap-2 min-w-max">
                <button
                  onClick={() => setSelectedDept("")}
                  className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${selectedDept === "" ? "bg-primary text-white shadow-md" : "text-muted-foreground hover:text-foreground"}`}
                  style={selectedDept !== "" ? { background: "rgba(239,246,255,0.8)", border: "1px solid rgba(186,215,255,0.6)" } : {}}
                >
                  Të gjithë
                </button>
                {ALL_DEPARTMENTS.map((dept) => (
                  <button
                    key={dept}
                    onClick={() => setSelectedDept(dept)}
                    className={`px-4 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${selectedDept === dept ? "bg-primary text-white shadow-md" : "text-muted-foreground hover:text-foreground"}`}
                    style={selectedDept !== dept ? { background: "rgba(239,246,255,0.8)", border: "1px solid rgba(186,215,255,0.6)" } : {}}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── CONTENT ── */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/40" />
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(99,102,241,0.05) 0%, transparent 70%)", filter: "blur(70px)" }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 relative z-10">

          {!showingAll && (
            <div>
              <h2 className="text-lg font-display font-bold text-foreground mb-6 flex items-center gap-2">
                <div className="w-1 h-5 bg-primary rounded-full" />
                {filteredStaff.length} rezultate
                {searchTerm && <span className="font-normal text-muted-foreground text-sm">për "{searchTerm}"</span>}
              </h2>
              {filteredStaff.length === 0 ? (
                <AnimateOnView>
                  <div className="text-center py-24 rounded-3xl border border-dashed border-blue-200 flex flex-col items-center" style={{ background: "rgba(255,255,255,0.8)", backdropFilter: "blur(16px)" }}>
                    <Search size={36} className="text-primary mb-4" />
                    <h3 className="text-xl font-display font-bold mb-2">Nuk u gjet asnjë rezultat</h3>
                    <button onClick={() => { setSearchTerm(""); setSelectedDept(""); }} className="mt-5 px-6 py-3 bg-primary text-white rounded-xl font-semibold text-sm">Pastro Filtrat</button>
                  </div>
                </AnimateOnView>
              ) : (
                <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  <AnimatePresence mode="popLayout">
                    {filteredStaff.map((member, i) => (
                      <motion.div key={member.id} layout initial={{ opacity: 0, scale: 0.95, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.3) }}>
                        <MemberCard member={member} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </div>
          )}

          {showingAll && (
            <>
              {[
                { members: MANAGEMENT, icon: Briefcase, color: "bg-primary", label: "Drejtoria & Shërbime", sub: "Drejtoria, shërbimi psikosocial dhe koordinimi" },
              ].map(({ members, icon: Icon, color, label, sub }) => (
                <AnimateOnView key={label}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center shadow-lg`}>
                      <Icon size={18} className="text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-display font-bold text-foreground">{label}</h2>
                      <p className="text-muted-foreground text-xs">{sub}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {members.map((m, i) => (
                      <AnimateOnView key={m.id} delay={i * 0.05} direction="up">
                        <MemberCard member={m} />
                      </AnimateOnView>
                    ))}
                  </div>
                </AnimateOnView>
              ))}

              {[
                { dept: "Gjuhë Angleze", label: "Departamenti i Gjuhës Angleze", color: "bg-blue-600" },
                { dept: "Gjuhë Gjermane & Spanjolle", label: "Departamenti i Gjuhës Gjermane & Spanjolle", color: "bg-indigo-600" },
                { dept: "Gjuhë Italiane, Turke & Ruse", label: "Departamenti i Gjuhës Italiane, Turke dhe Ruse", color: "bg-sky-600" },
                { dept: "Gjuhë Frënge", label: "Departamenti i Gjuhës Frënge", color: "bg-cyan-600" },
              ].map(({ dept, label, color }) => {
                const members = TEACHERS.filter(t => t.department === dept);
                return (
                  <AnimateOnView key={dept}>
                    <div className="flex items-center gap-3 mb-6">
                      <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center shadow-lg`}>
                        <Users size={18} className="text-white" />
                      </div>
                      <div>
                        <h2 className="text-xl font-display font-bold text-foreground">{label}</h2>
                        <p className="text-muted-foreground text-xs">{members.length} mësues</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                      {members.map((m, i) => (
                        <AnimateOnView key={m.id} delay={i * 0.05} direction="up">
                          <MemberCard member={m} />
                        </AnimateOnView>
                      ))}
                    </div>
                  </AnimateOnView>
                );
              })}

              <AnimateOnView>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center shadow-lg">
                    <Users size={18} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-display font-bold text-foreground">Mësuesit Ndihmës</h2>
                    <p className="text-muted-foreground text-xs">{SUPPORT_TEACHERS.length} mësues</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {SUPPORT_TEACHERS.map((m, i) => (
                    <AnimateOnView key={m.id} delay={i * 0.05} direction="up">
                      <MemberCard member={m} />
                    </AnimateOnView>
                  ))}
                </div>
              </AnimateOnView>

              <AnimateOnView>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-amber-600 flex items-center justify-center shadow-lg">
                    <Shield size={18} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-display font-bold text-foreground">Administrata</h2>
                    <p className="text-muted-foreground text-xs">Sekretaria dhe stafi ndihmës</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {[...SECRETARIES, ...SUPPORT_STAFF].map((m, i) => (
                    <AnimateOnView key={m.id} delay={i * 0.04} direction="up">
                      <MemberCard member={m} />
                    </AnimateOnView>
                  ))}
                </div>
              </AnimateOnView>
            </>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
