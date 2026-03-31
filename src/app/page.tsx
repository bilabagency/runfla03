import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Dishes from "@/components/Dishes";
import About from "@/components/About";
import Reservation from "@/components/Reservation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Dishes />
        <About />
        <Reservation />
      </main>
      <Footer />
    </>
  );
}
