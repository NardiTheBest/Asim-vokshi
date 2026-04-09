import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/layout/Layout";
import { AnimatePresence } from "framer-motion";

import Home from "@/pages/Home";
import About from "@/pages/About";
import Staff from "@/pages/Staff";
import Departments from "@/pages/Departments";
import News from "@/pages/News";
import NewsDetail from "@/pages/NewsDetail";
import StudentLife from "@/pages/StudentLife";
import Calendar from "@/pages/Calendar";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
      retry: 1,
    },
  },
});

function Router() {
  return (
    <AnimatePresence mode="wait">
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/rreth-nesh" component={About} />
        <Route path="/stafi" component={Staff} />
        <Route path="/departamentet" component={Departments} />
        <Route path="/lajme" component={News} />
        <Route path="/lajme/:id" component={NewsDetail} />
        <Route path="/jeta-studentore" component={StudentLife} />
        <Route path="/kalendari" component={Calendar} />
        <Route path="/kontakt" component={Contact} />
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Layout>
            <Router />
          </Layout>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
