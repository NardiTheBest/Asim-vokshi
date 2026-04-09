import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ScrollToTop } from "./ScrollToTop";
import { useLocation } from "wouter";
import { useEffect } from "react";

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location]);

  const isHome = location === "/";

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className={isHome ? "" : "pt-[72px]"}>
        {children}
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
