import { useState, useMemo } from "react";
import { Search, Flame, Calendar, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { PageTransition } from "@/components/ui/PageTransition";
import { AnimateOnView } from "@/components/ui/AnimateOnView";
import { useGetNews } from "@workspace/api-client-react";
import { NewsCard } from "@/components/shared/NewsCard";
import { useDebounce } from "@/hooks/use-debounce";
import { motion, AnimatePresence } from "framer-motion";

const STATIC_NEWS = [
  { id: "1", title: "Panairi i Shkencave 2025 – Fituesit e Shpallur", excerpt: "Tre projekte nga nxënësit e klasave 11-12 fituan vendet e para në Panairim Vjetor të Shkencave, duke u kualifikuar për fazën kombëtare.", publishedAt: "2025-04-10", category: "Njoftime", imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=500&fit=crop" },
  { id: "2", title: "Olimpiada e Matematikës – Tri Medalje për Shkollën Tonë", excerpt: "Nxënësit tanë fituan 1 ar, 1 argjend dhe 1 bronz në Olimpiadën Kombëtare të Matematikës 2025. Urime!", publishedAt: "2025-03-15", category: "Suksesi", imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=500&fit=crop" },
  { id: "3", title: "Shkëmbimi me Shkollën Italiane – Bologna 2025", excerpt: "20 nxënës nga Liceo Classico di Bologna vizituan shkollën tonë për 5 ditë. Aktivitete kulturore, klasa të përbashkëta dhe miqësi të reja.", publishedAt: "2025-03-01", category: "Ngjarje", imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=500&fit=crop" },
  { id: "4", title: "Ekipi i Basketbollit – Kampionë Rajonalë", excerpt: "Ekipi i basketbollit të djemve fitoi finalin rajonal duke mposhtur gjimnazin 'Partizani' me rezultatin 68–54. Finale kombëtare në prag!", publishedAt: "2025-02-20", category: "Sport", imageUrl: "https://images.unsplash.com/photo-1546519638405-a9d1a8cc2bac?w=800&h=500&fit=crop" },
  { id: "5", title: "Laboratori i Ri i Kimisë – Hapja Zyrtare", excerpt: "Laboratoi i ri i kimisë, me pajisje moderne nga Bashkia e Tiranës, u hap zyrtarisht nga drejtori i shkollës dhe Kryetari i Bashkisë.", publishedAt: "2025-02-05", category: "Njoftime", imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&h=500&fit=crop" },
  { id: "6", title: "Muaji i Arteve – Ekspozita dhe Koncerte", excerpt: "Nëntor ishte muaji i arteve me ekspozitë pikture nga nxënësit e klasave 10-12, koncerti i ansambleve vokalinstrumentale dhe shfaqje teatrale.", publishedAt: "2025-01-10", category: "Aktivitete", imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=500&fit=crop" },
  { id: "7", title: "Regjistrimet 2025–2026 Tashmë të Hapura", excerpt: "Regjistrimet për vitin akademik 2025-2026 janë të hapura deri më 30 Korrik 2025. Dokumentacioni i nevojshëm dhe procedura janë të disponueshme online.", publishedAt: "2025-01-02", category: "Njoftime", imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=500&fit=crop" },
  { id: "8", title: "Vizita Studimore në Bruksel – Parlamenti Europian", excerpt: "30 nxënës të klasave 12 vizituan Parlamentin Europian dhe institucionet e BE-së në kuadër të projektit 'Europianë të Rinj'.", publishedAt: "2024-12-15", category: "Ngjarje", imageUrl: "https://images.unsplash.com/photo-1498262257252-c282316b3098?w=800&h=500&fit=crop" },
  { id: "9", title: "Ceremonia e Diplomimit 2024 – 120 të Diplomuar", excerpt: "Me emocion dhe gëzim, 120 nxënës të klasës 12 morën diplomat e maturës. Ceremonia u mbajt në Auditoren e Shkollës me prezencën e familjeve.", publishedAt: "2024-06-20", category: "Ngjarje", imageUrl: "https://images.unsplash.com/photo-1543269664-76bc3997d9ea?w=800&h=500&fit=crop" },
];

export default function News() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 500);
  const [category, setCategory] = useState<string>("");

  const { data, isLoading, error } = useGetNews({
    search: debouncedSearch || undefined,
    category: category || undefined,
    limit: 12,
  });

  const categories = useMemo(() => {
    return data?.categories || ["Njoftime", "Ngjarje", "Suksesi", "Aktivitete", "Sport"];
  }, [data]);

  const allNews = useMemo(() => {
    if (data?.items && data.items.length > 0) return data.items;
    let filtered = STATIC_NEWS;
    if (category) filtered = filtered.filter(n => n.category === category);
    if (debouncedSearch) filtered = filtered.filter(n =>
      n.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      n.excerpt.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
    return filtered as any[];
  }, [data, category, debouncedSearch]);

  const featuredNews = allNews[0];
  const regularNews = allNews.slice(1);
  const showFeatured = !searchTerm && !category && !!featuredNews && !isLoading;

  return (
    <PageTransition>
      {/* Header */}
      <section className="bg-[#dbeafe] py-28 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(186,230,255,0.7),transparent_55%)]" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto relative z-10"
        >
          <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block">Qendra e Informacionit</span>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-[#0a192f]">Lajme & Njoftime</h1>
          <p className="text-lg text-slate-600 font-light leading-relaxed max-w-2xl mx-auto">
            Ngjarjet më të fundit, sukseset e studentëve dhe njoftimet e rëndësishme nga komuniteti ynë.
          </p>
        </motion.div>
      </section>

      {/* Filter Bar */}
      <section className="bg-white border-b border-blue-100 shadow-sm sticky top-[72px] z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex w-full lg:w-auto overflow-x-auto pb-1 lg:pb-0 gap-2 [-ms-overflow-style:none] [scrollbar-width:none]">
              {["", ...categories].map((cat) => (
                <button
                  key={cat || "all"}
                  onClick={() => setCategory(cat)}
                  className={`relative px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all flex-shrink-0 ${
                    category === cat
                      ? "bg-primary text-white shadow-md"
                      : "bg-blue-50 text-muted-foreground hover:bg-blue-100 hover:text-foreground border border-blue-100"
                  }`}
                >
                  {cat || "Të gjitha"}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <input
                type="text"
                placeholder="Kërko artikuj..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 bg-blue-50 border border-blue-100 rounded-full focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-sm font-medium"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-14 bg-blue-50/30 min-h-[50vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="space-y-10">
              <div className="animate-pulse bg-white rounded-3xl h-[450px] border border-blue-100 shadow-sm" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse bg-white rounded-3xl h-[400px] border border-blue-100" />
                ))}
              </div>
            </div>
          ) : error ? (
            <div className="space-y-14">
              {showFeatured && featuredNews && (
                <AnimateOnView direction="up">
                  <Link
                    href={`/lajme/${featuredNews.id}`}
                    className="group block bg-white rounded-3xl overflow-hidden shadow-lg border border-blue-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500"
                  >
                    <div className="flex flex-col lg:flex-row min-h-[440px]">
                      <div className="lg:w-3/5 relative overflow-hidden min-h-[240px]">
                        <div className="absolute top-5 left-5 z-20 flex gap-2">
                          <span className="px-3 py-1.5 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-1.5">
                            <Flame size={12} /> E Veçuar
                          </span>
                          <span className="px-3 py-1.5 bg-white/90 backdrop-blur-md text-primary text-xs font-bold rounded-full">
                            {featuredNews.category}
                          </span>
                        </div>
                        <img
                          src={featuredNews.imageUrl || "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=1200&h=800&fit=crop"}
                          alt={featuredNews.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="lg:w-2/5 p-8 lg:p-12 flex flex-col justify-center">
                        <div className="flex items-center gap-2 text-muted-foreground text-xs font-bold uppercase tracking-wider mb-5">
                          <Calendar size={14} />
                          {new Date(featuredNews.publishedAt).toLocaleDateString("sq-AL", { day: "numeric", month: "long", year: "numeric" })}
                        </div>
                        <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4 leading-tight group-hover:text-primary transition-colors">
                          {featuredNews.title}
                        </h2>
                        <p className="text-muted-foreground mb-8 line-clamp-3 leading-relaxed text-sm">{featuredNews.excerpt}</p>
                        <div className="mt-auto flex items-center gap-2 text-primary font-bold text-sm">
                          Lexo Artikullin e Plotë
                          <ChevronRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </AnimateOnView>
              )}
              <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {STATIC_NEWS.slice(showFeatured ? 1 : 0).map((news, idx) => (
                  <motion.div
                    key={news.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: Math.min(idx * 0.06, 0.3) }}
                  >
                    <Link href={`/lajme/${news.id}`} className="group block bg-white rounded-3xl overflow-hidden shadow-sm border border-blue-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                      <div className="relative overflow-hidden h-48">
                        <img src={news.imageUrl} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-primary text-xs font-bold">{news.category}</span>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-1.5 text-muted-foreground text-xs mb-2">
                          <Calendar size={11} />
                          {new Date(news.publishedAt).toLocaleDateString("sq-AL", { day: "numeric", month: "long", year: "numeric" })}
                        </div>
                        <h3 className="font-display font-bold text-foreground text-base leading-snug mb-2 group-hover:text-primary transition-colors line-clamp-2">{news.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">{news.excerpt}</p>
                        <div className="mt-4 flex items-center gap-1 text-primary font-semibold text-sm">Lexo më shumë <ChevronRight size={14} /></div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ) : allNews.length > 0 ? (
            <div className="space-y-14">
              {/* Featured Article */}
              {showFeatured && featuredNews && (
                <AnimateOnView direction="up">
                  <Link
                    href={`/lajme/${featuredNews.id}`}
                    className="group block bg-white rounded-3xl overflow-hidden shadow-lg border border-blue-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500"
                  >
                    <div className="flex flex-col lg:flex-row min-h-[440px]">
                      <div className="lg:w-3/5 relative overflow-hidden min-h-[240px]">
                        <div className="absolute top-5 left-5 z-20 flex gap-2">
                          <span className="px-3 py-1.5 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-1.5">
                            <Flame size={12} /> E Veçuar
                          </span>
                          <span className="px-3 py-1.5 bg-white/90 backdrop-blur-md text-primary text-xs font-bold rounded-full">
                            {featuredNews.category}
                          </span>
                        </div>
                        <img
                          src={featuredNews.imageUrl || "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=1200&h=800&fit=crop"}
                          alt={featuredNews.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                      <div className="lg:w-2/5 p-8 lg:p-12 flex flex-col justify-center">
                        <div className="flex items-center gap-2 text-muted-foreground text-xs font-bold uppercase tracking-wider mb-5">
                          <Calendar size={14} />
                          {new Date(featuredNews.publishedAt).toLocaleDateString("sq-AL", { day: "numeric", month: "long", year: "numeric" })}
                        </div>
                        <h2 className="text-2xl lg:text-3xl font-display font-bold text-foreground mb-4 leading-tight group-hover:text-primary transition-colors">
                          {featuredNews.title}
                        </h2>
                        <p className="text-muted-foreground mb-8 line-clamp-3 leading-relaxed text-sm">{featuredNews.excerpt}</p>
                        <div className="mt-auto flex items-center gap-2 text-primary font-bold text-sm">
                          Lexo Artikullin e Plotë
                          <ChevronRight size={18} className="group-hover:translate-x-1.5 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </AnimateOnView>
              )}

              {/* Grid of other articles */}
              {((showFeatured && regularNews.length > 0) || !showFeatured) && (
                <div>
                  {showFeatured && (
                    <h3 className="text-2xl font-display font-bold text-foreground mb-8 flex items-center gap-3">
                      <div className="w-1 h-7 bg-primary rounded-full" />
                      Lajme të tjera
                    </h3>
                  )}
                  <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                    <AnimatePresence mode="popLayout">
                      {(showFeatured ? regularNews : allNews).map((news, idx) => (
                        <motion.div
                          key={news.id}
                          layout
                          initial={{ opacity: 0, scale: 0.95, y: 20 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.35, delay: Math.min(idx * 0.06, 0.3) }}
                        >
                          {data?.items && data.items.length > 0 ? (
                            <NewsCard news={news} />
                          ) : (
                            <Link href={`/lajme/${news.id}`} className="group block bg-white rounded-3xl overflow-hidden shadow-sm border border-blue-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                              <div className="relative overflow-hidden h-48">
                                <img src={news.imageUrl} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-primary text-xs font-bold">{news.category}</span>
                              </div>
                              <div className="p-5">
                                <div className="flex items-center gap-1.5 text-muted-foreground text-xs mb-2">
                                  <Calendar size={11} />
                                  {new Date(news.publishedAt).toLocaleDateString("sq-AL", { day: "numeric", month: "long", year: "numeric" })}
                                </div>
                                <h3 className="font-display font-bold text-foreground text-base leading-snug mb-2 group-hover:text-primary transition-colors line-clamp-2">{news.title}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">{news.excerpt}</p>
                                <div className="mt-4 flex items-center gap-1 text-primary font-semibold text-sm">Lexo më shumë <ChevronRight size={14} /></div>
                              </div>
                            </Link>
                          )}
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                </div>
              )}
            </div>
          ) : (
            <AnimateOnView>
              <div className="text-center py-28 bg-white rounded-3xl border border-dashed border-blue-200 flex flex-col items-center shadow-sm">
                <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center text-primary mb-5">
                  <Search size={36} />
                </div>
                <h3 className="text-2xl font-display font-bold mb-2">Nuk ka rezultate</h3>
                <p className="text-muted-foreground max-w-sm text-sm">
                  {searchTerm ? `Kërkimi për "${searchTerm}" nuk prodhoi asnjë lajm.` : "Nuk ka lajme për momentin."}
                </p>
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="mt-7 px-6 py-3 bg-primary text-white rounded-xl font-semibold text-sm"
                  >
                    Pastro Kërkimin
                  </button>
                )}
              </div>
            </AnimateOnView>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
