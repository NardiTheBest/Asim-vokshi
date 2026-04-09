import { Link } from "wouter";
import { Calendar, ArrowUpRight } from "lucide-react";
import type { NewsItem } from "@workspace/api-client-react";

const CATEGORY_COLORS: Record<string, string> = {
  Suksesi: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Ngjarje: "bg-blue-50 text-blue-700 border-blue-200",
  Aktivitete: "bg-violet-50 text-violet-700 border-violet-200",
  Njoftime: "bg-amber-50 text-amber-700 border-amber-200",
  Sport: "bg-orange-50 text-orange-700 border-orange-200",
};

export function NewsCard({ news }: { news: NewsItem }) {
  const formattedDate = new Date(news.publishedAt).toLocaleDateString("sq-AL", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const imageUrl = news.imageUrl || "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=800&h=600&fit=crop";
  const categoryColor = CATEGORY_COLORS[news.category] || "bg-muted text-muted-foreground border-border";

  return (
    <Link
      href={`/lajme/${news.id}`}
      className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl hover:shadow-black/8 hover:-translate-y-1.5 transition-all duration-400"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={imageUrl}
          alt={news.title}
          className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
          <ArrowUpRight size={16} className="text-foreground" />
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-3">
          <span className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide border ${categoryColor}`}>
            {news.category}
          </span>
          <time className="flex items-center gap-1.5 text-muted-foreground text-xs">
            <Calendar size={12} />
            {formattedDate}
          </time>
        </div>

        <h3 className="font-display font-bold text-lg text-foreground mb-2 leading-snug group-hover:text-primary transition-colors duration-300 line-clamp-2">
          {news.title}
        </h3>

        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 flex-grow">
          {news.excerpt}
        </p>

        <div className="mt-4 pt-4 border-t border-border/50 flex items-center text-primary font-semibold text-sm">
          Lexo më shumë
          <ArrowUpRight size={15} className="ml-1.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
