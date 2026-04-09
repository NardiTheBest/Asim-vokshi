import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Kryefaqja" },
  { href: "/rreth-nesh", label: "Rreth Nesh" },
  { href: "/stafi", label: "Stafi Akademik" },
  { href: "/departamentet", label: "Departamentet" },
  { href: "/lajme", label: "Lajme & Ngjarje" },
  { href: "/jeta-studentore", label: "Jeta Studentore" },
  { href: "/kalendari", label: "Kalendari" },
  { href: "/kontakt", label: "Kontakt" },
];

export function Navbar() {
  const [location] = useLocation();
  const [scrollY, setScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY: motionScrollY } = useScroll();

  const isHome = location === "/";
  const isScrolled = scrollY > 60;
  const isSolid = isScrolled || !isHome;

  useMotionValueEvent(motionScrollY, "change", (v) => setScrollY(v));

  useEffect(() => { setIsMobileMenuOpen(false); }, [location]);

  return (
    <>
      <motion.header
        className="fixed top-0 w-full z-50"
        animate={{
          backdropFilter: isSolid ? "blur(24px) saturate(180%)" : "blur(10px)",
          backgroundColor: isSolid ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.06)",
          borderBottomColor: isSolid ? "rgba(186,215,240,0.5)" : "transparent",
          boxShadow: isSolid ? "0 4px 32px rgba(37,99,235,0.07)" : "none",
          paddingTop: isSolid ? "12px" : "20px",
          paddingBottom: isSolid ? "12px" : "20px",
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        style={{ borderBottom: "1px solid" }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex justify-between items-center">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <motion.div
                className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-base overflow-hidden relative"
                animate={{
                  backgroundColor: "hsl(216,61%,26%)",
                }}
              >
                <span className="relative z-10 font-display font-bold text-sm tracking-wide text-white">
                  AV
                </span>
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.2), transparent)" }}
                />
              </motion.div>

              <div className="flex flex-col">
                <motion.span
                  animate={{ color: isSolid ? "hsl(216,61%,26%)" : "#ffffff" }}
                  transition={{ duration: 0.35 }}
                  className="font-display font-bold text-[1.1rem] leading-tight"
                >
                  Asim Vokshi
                </motion.span>
                <motion.span
                  animate={{ color: isSolid ? "rgba(71,85,105,0.8)" : "rgba(255,255,255,0.6)" }}
                  transition={{ duration: 0.35 }}
                  className="text-[0.6rem] tracking-[0.2em] uppercase font-medium"
                >
                  Gjimnazi · Tiranë
                </motion.span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-0.5">
              {NAV_LINKS.map((link) => {
                const isActive = location === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="relative px-3 py-2 rounded-lg text-[12.5px] font-medium transition-colors duration-200 group"
                  >
                    <motion.span
                      animate={{
                        color: isActive
                          ? "hsl(216,61%,26%)"
                          : isSolid
                            ? "rgba(51,65,85,0.85)"
                            : "rgba(255,255,255,0.82)",
                      }}
                      transition={{ duration: 0.3 }}
                      className="relative z-10"
                    >
                      {link.label}
                    </motion.span>

                    {/* Hover bg */}
                    <motion.div
                      className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{
                        backgroundColor: isSolid ? "rgba(37,99,235,0.06)" : "rgba(255,255,255,0.10)",
                      }}
                    />

                    {/* Active underline */}
                    {isActive && (
                      <motion.div
                        layoutId="nav-pill"
                        className="absolute bottom-1 left-2.5 right-2.5 h-[2px] rounded-full bg-primary"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </Link>
                );
              })}

              {/* CTA */}
              <Link
                href="/kontakt"
                className="group relative ml-3 px-4 py-2.5 rounded-xl overflow-hidden text-[12.5px] font-semibold text-white shadow-[0_4px_20px_rgba(37,99,235,0.3)] hover:shadow-[0_6px_28px_rgba(37,99,235,0.45)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[hsl(216,61%,26%)] to-[hsl(216,61%,38%)]" />
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
                <span className="relative z-10">Apliko Tani</span>
              </Link>
            </nav>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              <motion.div animate={{ color: isSolid ? "#0f172a" : "#ffffff" }} transition={{ duration: 0.3 }}>
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </motion.div>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="md:hidden overflow-hidden bg-white/97 backdrop-blur-xl border-t border-blue-100 shadow-xl"
            >
              <div className="p-4 flex flex-col gap-1">
                {NAV_LINKS.map((link, i) => {
                  const isActive = location === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.035, duration: 0.2 }}
                    >
                      <Link
                        href={link.href}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm transition-all ${
                          isActive
                            ? "bg-blue-50 text-primary font-semibold"
                            : "text-slate-700 hover:bg-blue-50/60 font-medium"
                        }`}
                      >
                        {link.label}
                        {isActive && <ChevronRight size={16} className="text-primary" />}
                      </Link>
                    </motion.div>
                  );
                })}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: NAV_LINKS.length * 0.035 }}
                  className="mt-3 pt-3 border-t border-blue-100"
                >
                  <Link
                    href="/kontakt"
                    className="flex items-center justify-center py-3.5 rounded-xl bg-gradient-to-r from-[hsl(216,61%,26%)] to-[hsl(216,61%,38%)] text-white font-semibold text-sm shadow-md"
                  >
                    Apliko Tani
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
