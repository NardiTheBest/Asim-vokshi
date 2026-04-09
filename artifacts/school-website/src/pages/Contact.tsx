import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Phone, Mail, Send, Clock } from "lucide-react";
import { PageTransition } from "@/components/ui/PageTransition";
import { AnimateOnView } from "@/components/ui/AnimateOnView";
import { useSubmitContact } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

const formSchema = z.object({
  name: z.string().min(2, "Emri duhet të ketë të paktën 2 karaktere"),
  email: z.string().email("Ju lutem vendosni një email të vlefshëm"),
  subject: z.string().min(3, "Subjekti duhet të ketë të paktën 3 karaktere"),
  message: z.string().min(10, "Mesazhi duhet të ketë të paktën 10 karaktere"),
});

type FormValues = z.infer<typeof formSchema>;

const CONTACT_INFO = [
  { icon: MapPin, color: "text-blue-400", title: "Adresa", lines: ["Rruga e Kavajës, Nr. 120", "Tiranë, Shqipëri 1001"] },
  { icon: Phone, color: "text-sky-400", title: "Telefon", lines: ["+355 4 222 3456"] },
  { icon: Mail, color: "text-indigo-400", title: "Email", lines: ["info@asimvokshi.edu.al"] },
  { icon: Clock, color: "text-emerald-400", title: "Orët e Punës", lines: ["E Hënë – E Premte: 08:00 – 17:00"] },
];

const FAQ = [
  { q: "Si mund të aplikoj për regjistrim?", a: "Regjistrimi bëhet online ose pranë sekretarisë të shkollës. Dokumentacioni kërkohet deri më 30 Korrik." },
  { q: "Cilat dokumente nevojiten?", a: "Certifikata e lindjes, dëftesa e shkollës 9-vjeçare, foto ID dhe formular i plotësuar i regjistrimit." },
  { q: "A ka bursa ose lehtësi?", a: "Po, shkolla ofron bursa bazuar në arritjet akademike. Kontaktoni sekretarinë për detaje të plota." },
  { q: "Si mund të kontaktoj mësuesin kujdestar?", a: "Çdo mësues kujdestar ka orë pranimesh javore. Orarin e plotë mund ta gjeni në sekretari." },
];

export default function Contact() {
  const { toast } = useToast();
  const { mutate: submitForm, isPending } = useSubmitContact();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: FormValues) => {
    submitForm({ data }, {
      onSuccess: (res) => {
        toast({ title: "Mesazhi u dërgua!", description: res.message || "Do t'ju përgjigjem brenda 24 orëve." });
        reset();
      },
      onError: () => {
        toast({ title: "Gabim në dërgim", description: "Ndodhi një problem. Ju lutem provoni përsëri.", variant: "destructive" });
      },
    });
  };

  return (
    <PageTransition>
      {/* ── HERO ── */}
      <section className="relative py-32 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#060e1f] via-[#091828] to-[#0d2040]" />
        <div className="absolute top-[-5%] right-[10%] w-[45vw] h-[45vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(59,130,246,0.18) 0%, transparent 65%)", filter: "blur(70px)" }} />
        <div className="absolute bottom-[-5%] left-[5%] w-[30vw] h-[30vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(99,102,241,0.14) 0%, transparent 65%)", filter: "blur(55px)" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#060e1f]/50 z-[1]" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto px-4 relative z-10">
          <span className="text-white/40 font-bold tracking-[0.3em] uppercase text-xs mb-5 block">Jemi Këtu për Ju</span>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-white" style={{ textShadow: "0 0 60px rgba(99,140,255,0.3)" }}>Na Kontaktoni</h1>
          <p className="text-lg text-white/55 font-light leading-relaxed max-w-xl mx-auto">
            Keni pyetje për regjistrimet, kurrikulën apo jetën shkollore? Na shkruani dhe do t'ju përgjigjemi brenda 24 orëve.
          </p>
        </motion.div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/40" />
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(99,102,241,0.06) 0%, transparent 70%)", filter: "blur(70px)" }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-2 flex flex-col gap-5">
              <AnimateOnView direction="left">
                <h2 className="text-2xl font-display font-bold text-foreground mb-1">Informacion Kontakti</h2>
                <p className="text-muted-foreground text-sm mb-6">Gjeni mënyra të ndryshme për të na arritur.</p>
              </AnimateOnView>

              {CONTACT_INFO.map((item, idx) => (
                <AnimateOnView key={idx} delay={idx * 0.1} direction="left">
                  <motion.div
                    className="p-5 rounded-2xl flex items-start gap-4 group"
                    style={{ background: "rgba(255,255,255,0.82)", backdropFilter: "blur(20px)", border: "1px solid rgba(186,215,255,0.5)", boxShadow: "0 4px 20px rgba(37,99,235,0.06)" }}
                    whileHover={{ y: -3, boxShadow: "0 16px 40px rgba(37,99,235,0.12)", borderColor: "rgba(37,99,235,0.22)" }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.12)" }}>
                      <item.icon size={20} className={item.color} />
                    </div>
                    <div>
                      <p className="font-bold text-foreground text-sm mb-1">{item.title}</p>
                      {item.lines.map((line, i) => (
                        <p key={i} className="text-muted-foreground text-sm">{line}</p>
                      ))}
                    </div>
                  </motion.div>
                </AnimateOnView>
              ))}

              <AnimateOnView direction="left" delay={0.4}>
                <div className="rounded-2xl overflow-hidden border border-blue-100/60 h-52 mt-2" style={{ boxShadow: "0 8px 32px rgba(37,99,235,0.08)" }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d47913.38507850257!2d19.782806558203115!3d41.328320499999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1350310470fac5bd%3A0xe5ea8f1d8c1c4e9e!2sTirana%2C%20Albania!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                    className="w-full h-full border-0 filter grayscale hover:grayscale-0 transition-all duration-700"
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Harta e Tiranës"
                  />
                </div>
              </AnimateOnView>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <AnimateOnView direction="right">
                <div className="rounded-3xl p-8 lg:p-10" style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(24px)", border: "1px solid rgba(186,215,255,0.5)", boxShadow: "0 20px 60px rgba(37,99,235,0.08)" }}>
                  <h2 className="text-2xl font-display font-bold text-foreground mb-2">Dërgoni Mesazhin Tuaj</h2>
                  <p className="text-muted-foreground text-sm mb-8">Plotësoni formularin më poshtë dhe stafi ynë do t'ju kontaktojë.</p>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-1.5">Emri i Plotë *</label>
                        <input
                          {...register("name")}
                          placeholder="p.sh. Arben Hoxha"
                          className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all text-sm"
                          style={{ background: "rgba(239,246,255,0.8)", border: "1px solid rgba(186,215,255,0.7)" }}
                        />
                        {errors.name && <p className="text-xs text-red-500 mt-1.5 font-medium">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-1.5">Adresa Email *</label>
                        <input
                          type="email"
                          {...register("email")}
                          placeholder="juaj@email.com"
                          className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all text-sm"
                          style={{ background: "rgba(239,246,255,0.8)", border: "1px solid rgba(186,215,255,0.7)" }}
                        />
                        {errors.email && <p className="text-xs text-red-500 mt-1.5 font-medium">{errors.email.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-1.5">Subjekti *</label>
                      <input
                        {...register("subject")}
                        placeholder="p.sh. Pyetje për Regjistrimet"
                        className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all text-sm"
                        style={{ background: "rgba(239,246,255,0.8)", border: "1px solid rgba(186,215,255,0.7)" }}
                      />
                      {errors.subject && <p className="text-xs text-red-500 mt-1.5 font-medium">{errors.subject.message}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-1.5">Mesazhi *</label>
                      <textarea
                        rows={5}
                        {...register("message")}
                        placeholder="Shkruani mesazhin tuaj këtu..."
                        className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all text-sm resize-none"
                        style={{ background: "rgba(239,246,255,0.8)", border: "1px solid rgba(186,215,255,0.7)" }}
                      />
                      {errors.message && <p className="text-xs text-red-500 mt-1.5 font-medium">{errors.message.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={isPending}
                      className="group flex items-center justify-center gap-2.5 w-full px-8 py-4 bg-primary text-white rounded-xl font-bold hover:bg-[hsl(216,61%,32%)] shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isPending ? (
                        <span className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Po dërgohet...
                        </span>
                      ) : (
                        <>
                          Dërgo Mesazhin
                          <Send size={17} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </AnimateOnView>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-white" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[50vw] h-[30vw] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(37,99,235,0.04) 0%, transparent 70%)", filter: "blur(60px)" }} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimateOnView className="text-center mb-10">
            <span className="text-primary font-bold tracking-widest uppercase text-xs mb-3 block">Pyetje të Shpeshta</span>
            <h2 className="text-3xl font-display font-bold text-foreground mb-2">Pyetje & Përgjigje</h2>
            <p className="text-muted-foreground text-sm">Gjeni përgjigjet e pyetjeve më të shpeshta.</p>
          </AnimateOnView>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FAQ.map((faq, i) => (
              <AnimateOnView key={i} delay={i * 0.08} direction="up">
                <motion.div
                  className="rounded-2xl p-6 group"
                  style={{ background: "rgba(255,255,255,0.82)", backdropFilter: "blur(20px)", border: "1px solid rgba(186,215,255,0.5)", boxShadow: "0 4px 20px rgba(37,99,235,0.05)" }}
                  whileHover={{ y: -4, boxShadow: "0 16px 40px rgba(37,99,235,0.10)", borderColor: "rgba(37,99,235,0.20)" }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="font-bold text-foreground text-sm mb-2 group-hover:text-primary transition-colors">{faq.q}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
                </motion.div>
              </AnimateOnView>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
