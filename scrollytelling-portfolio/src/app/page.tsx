import Navbar from "@/components/Navbar";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import Capabilities from "@/components/Capabilities";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#121212] text-zinc-100">
      <Navbar />
      <ScrollyCanvas />
      <Projects />
      <Capabilities />
      <Footer />
    </main>
  );
}
