import Hero from "@/components/Hero";
import Navbar from "@/components/Navabr";
import About from "@/components/about";
import Art from "@/components/art";
import CenterDiv from "@/components/centerdev";
import Cocktails from "@/components/cocktails";
import Contact from "@/components/contact";
import Menu from "@/components/menu";
import Image from "next/image";

export default function Home() {
  return (
     <main>
      <Navbar />
      <Hero /> 
      <Cocktails />
      <About />
      <Art />
      <Menu />
      <Contact />
     </main>
  
  );
}
