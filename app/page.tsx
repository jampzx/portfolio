import {
  Navbar,
  Footer,
  Hero,
  About,
  Experience,
  Projects,
  Skills,
  Contact,
} from "@/components";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
