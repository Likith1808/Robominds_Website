import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ScrollProgress } from "@/components/ui/scroll-progress-1";
import { LenisProvider } from "@/components/providers/LenisProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BackToTop from "@/components/BackToTop";
import Home from "@/pages/Home";
import AboutUs from "@/pages/AboutUs";
import Admissions from "@/pages/Admissions";
import Academics from "@/pages/Academics";
import StudentLife from "@/pages/StudentLife";
import Gallery from "@/pages/Gallery";
import Events from "@/pages/Events";
import ParentsCorner from "@/pages/ParentsCorner";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgress
        variant="gold"
        size="sm"
        position="top"
        glow="none"
        className="z-[70]"
        smooth
        springConfig={{ stiffness: 100, damping: 30, restDelta: 0.001 }}
      />
      <Navbar />
      <main className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={AboutUs} />
          <Route path="/admissions" component={Admissions} />
          <Route path="/academics" component={Academics} />
          <Route path="/student-life" component={StudentLife} />
          <Route path="/gallery" component={Gallery} />
          <Route path="/events" component={Events} />
          <Route path="/parents-corner" component={ParentsCorner} />
          <Route path="/contact" component={Contact} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <LenisProvider>
            <Router />
          </LenisProvider>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
