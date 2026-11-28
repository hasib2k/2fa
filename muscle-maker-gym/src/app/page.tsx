import { Loader, Nav, SmoothScroll } from "@/components/Chrome";
import { GalleryProvider } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { About, Bait, Cards, Columns, Faq, Floor, Footer, Journey, Marquee1, Marquee2, Programs, Statement } from "@/components/Sections";

/* Stacked panels that slide over each other as you scroll. */
export default function Home() {
  return (
    <div className="relative">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-[var(--lime)] focus:px-4 focus:py-2 focus:text-black">
        Skip to content
      </a>
      <SmoothScroll />
      <Loader />
      <GalleryProvider>
        <Nav />
        <main id="main">
          <Hero />
          <Cards />
          <Marquee1 />
          <About />
          <Programs />
          <Marquee2 />
          <Floor />
          <Bait />
          <Statement />
          <Columns />
          <Journey />
          <Faq />
        </main>
        <Footer />
      </GalleryProvider>
    </div>
  );
}
