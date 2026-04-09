import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-9xl font-display font-bold text-primary/10 mb-4">404</p>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
          Faqja nuk u gjet
        </h1>
        <p className="text-lg text-muted-foreground mb-10 max-w-md mx-auto">
          Faqja që po kërkoni nuk ekziston ose është zhvendosur në një adresë tjetër.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link 
            href="/"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-white font-semibold hover:bg-primary/90 transition-colors shadow-lg"
          >
            <Home size={18} />
            Kryefaqja
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-border text-foreground font-semibold hover:bg-muted transition-colors"
          >
            <ArrowLeft size={18} />
            Kthehu Mbrapa
          </button>
        </div>
      </motion.div>
    </div>
  );
}
