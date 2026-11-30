import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Machines from "@/components/Machines";
import Explained from "@/components/Explained";
import History from "@/components/History";
import Drivers from "@/components/Drivers";
import Teams from "@/components/Teams";
import Calendar from "@/components/Calendar";
import Circuits from "@/components/Circuits";
import Tech from "@/components/Tech";
import FeelTheRace from "@/components/FeelTheRace";
import Future from "@/components/Future";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Machines />
        <Explained />
        <History />
        <Drivers />
        <Teams />
        <Calendar />
        <Circuits />
        <Tech />
        <FeelTheRace />
        <Future />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
