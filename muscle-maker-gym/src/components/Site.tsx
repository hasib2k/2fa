import { Loader, Nav, SmoothScroll } from "./Chrome";
import { GalleryProvider } from "./Gallery";
import { Hero, type HeroVisual } from "./Hero";
import { About, Bait, Cards, Columns, Faq, Floor, Footer, Journey, Marquee1, Marquee2, Programs, Statement } from "./Sections";

/* The whole one-page site. Stacked panels slide over each other as you scroll. */
export function Site({ hero = "stack" }: { hero?: HeroVisual }) {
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
          <Hero visual={hero} />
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
