import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Toaster } from "@/components/ui/sonner";
import { Reveal } from "./Reveal";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <Navbar />
      <main className="flex-1">
        <Reveal variant="fade" duration={800} once>
          {children}
        </Reveal>
      </main>
      <Footer />
      <Toaster position="bottom-right" />
    </div>
  );
}
