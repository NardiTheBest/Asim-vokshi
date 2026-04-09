import { Link } from "wouter";
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, ArrowRight } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a192f] text-white pt-24 pb-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-primary via-accent to-secondary" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-4 group w-fit">
              <img
                src="/logo.png"
                alt="Asim Vokshi Logo"
                className="w-14 h-14 object-contain opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 drop-shadow-[0_0_12px_rgba(255,255,255,0.2)]"
              />
              <span className="font-display font-bold text-2xl leading-tight group-hover:text-accent transition-colors">
                Gjimnazi<br />Asim Vokshi
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed">
              Përgatisim liderët e së nesërmes përmes një edukimi të jashtëzakonshëm, vlerave të forta dhe inovacioneve të vazhdueshme që prej vitit 1947.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-[#0a192f] transition-all duration-300 group">
                <Facebook size={18} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-[#0a192f] transition-all duration-300 group">
                <Instagram size={18} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent hover:border-accent hover:text-[#0a192f] transition-all duration-300 group">
                <Twitter size={18} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-xl mb-6">Lidhje të Shpejta</h3>
            <ul className="flex flex-col gap-4">
              {[
                { label: "Kryefaqja", href: "/" },
                { label: "Rreth Nesh", href: "/rreth-nesh" },
                { label: "Stafi Akademik", href: "/stafi" },
                { label: "Lajme & Ngjarje", href: "/lajme" },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/60 hover:text-accent flex items-center gap-2 transition-colors group">
                    <ArrowRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-xl mb-6">Informacion</h3>
            <ul className="flex flex-col gap-4">
              {[
                "Kalendari Akademik",
                "Rregullorja e Shkollës",
                "Klubet Studentore",
                "Portali i Prindërve"
              ].map(item => (
                <li key={item}>
                  <a href="#" className="text-white/60 hover:text-accent flex items-center gap-2 transition-colors group">
                    <ArrowRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-xl mb-6">Kontakt</h3>
            <ul className="flex flex-col gap-5">
              <li className="flex items-start gap-4 text-white/60 hover:text-white transition-colors">
                <div className="bg-white/5 p-2 rounded-lg text-accent mt-0.5">
                  <MapPin size={18} />
                </div>
                <span className="text-sm leading-relaxed">Rruga e Kavajës, Nr. 120<br />Tiranë, Shqipëri</span>
              </li>
              <li className="flex items-center gap-4 text-white/60 hover:text-white transition-colors">
                <div className="bg-white/5 p-2 rounded-lg text-accent">
                  <Phone size={18} />
                </div>
                <span className="text-sm">+355 4 222 3456</span>
              </li>
              <li className="flex items-center gap-4 text-white/60 hover:text-white transition-colors">
                <div className="bg-white/5 p-2 rounded-lg text-accent">
                  <Mail size={18} />
                </div>
                <span className="text-sm">info@gjimnaziasimvokshi.edu.al</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40">
          <p>&copy; {currentYear} Gjimnazi Asim Vokshi. Të gjitha të drejtat e rezervuara.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent transition-colors">Politika e Privatësisë</a>
            <a href="#" className="hover:text-accent transition-colors">Kushtet e Përdorimit</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
