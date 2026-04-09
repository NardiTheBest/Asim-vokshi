import { useRoute } from "wouter";
import { Calendar, ChevronLeft } from "lucide-react";
import { Link } from "wouter";
import { PageTransition } from "@/components/ui/PageTransition";
import { useGetNewsById } from "@workspace/api-client-react";

export default function NewsDetail() {
  const [, params] = useRoute("/lajme/:id");
  const id = params?.id ? parseInt(params.id, 10) : 0;

  const { data: news, isLoading, error } = useGetNewsById(id);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 animate-pulse">
        <div className="h-8 bg-muted w-32 rounded mb-8"></div>
        <div className="h-12 bg-muted w-3/4 rounded mb-6"></div>
        <div className="h-6 bg-muted w-1/4 rounded mb-10"></div>
        <div className="h-[400px] bg-muted rounded-2xl mb-10"></div>
        <div className="space-y-4">
          <div className="h-4 bg-muted w-full rounded"></div>
          <div className="h-4 bg-muted w-full rounded"></div>
          <div className="h-4 bg-muted w-5/6 rounded"></div>
        </div>
      </div>
    );
  }

  if (error || !news) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h2 className="text-3xl font-display font-bold text-foreground mb-4">Artikulli nuk u gjet</h2>
        <p className="text-muted-foreground mb-8">Lajmi që po kërkoni mund të jetë fshirë ose adresa është e pasaktë.</p>
        <Link href="/lajme" className="px-6 py-3 bg-primary text-white rounded-xl font-medium">
          Kthehu tek Lajmet
        </Link>
      </div>
    );
  }

  const formattedDate = new Date(news.publishedAt).toLocaleDateString("sq-AL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const imageUrl = news.imageUrl || "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=1200&h=800&fit=crop";

  return (
    <PageTransition>
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        <Link
          href="/lajme"
          className="inline-flex items-center text-muted-foreground hover:text-primary font-medium transition-colors mb-10 group"
        >
          <ChevronLeft size={20} className="mr-1 group-hover:-translate-x-1 transition-transform" />
          Të gjitha lajmet
        </Link>

        <header className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <span className="px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-bold uppercase tracking-wider">
              {news.category}
            </span>
            <div className="flex items-center text-muted-foreground text-sm font-medium">
              <Calendar size={16} className="mr-2" />
              {formattedDate}
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground leading-tight mb-6">
            {news.title}
          </h1>

          <p className="text-xl text-muted-foreground leading-relaxed border-l-4 border-accent pl-6 py-2 italic font-display">
            {news.excerpt}
          </p>
        </header>

        <figure className="mb-12 rounded-2xl overflow-hidden bg-muted shadow-lg border border-border">
          <img
            src={imageUrl}
            alt={news.title}
            className="w-full h-auto object-cover max-h-[600px]"
          />
        </figure>

        <div className="prose prose-lg prose-headings:font-display prose-headings:font-bold prose-p:text-muted-foreground prose-a:text-primary max-w-none">
          {news.content.split('\n').map((paragraph, idx) => (
            paragraph.trim() ? <p key={idx}>{paragraph}</p> : <br key={idx} />
          ))}
        </div>

      </article>
    </PageTransition>
  );
}
