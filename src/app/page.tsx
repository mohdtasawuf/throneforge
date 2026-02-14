import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import Gameplay from "@/components/sections/Gameplay";
import About from "@/components/sections/About";
import Newsletter from "@/components/sections/Newsletter";

export default function Home() {
  return (
    <main className="min-h-screen bg-studio-black flex flex-col">
      <Navbar />
      <Hero />
      <Features />
      <Gameplay />
      <About />
      <Newsletter />
      <Footer />
    </main>
  );
}
