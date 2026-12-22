import SplitRail from '@taylorurl/split-rail';
import ActionRail from './ActionRail';
import Footer from './Footer';
import Header from './Header';
import PreviewNote from './PreviewNote';

export default function Layout({ children }) {
  return (
    // The bottom padding is the space the phone action rail sits over.
    <div className="flex min-h-dvh flex-col bg-night pb-[calc(var(--rail-height)+env(safe-area-inset-bottom,0px))]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-vis focus:px-4 focus:py-3 focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <PreviewNote />
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 bg-paper">
        {children}
      </main>
      <Footer>
        <SplitRail />
      </Footer>
      <ActionRail />
    </div>
  );
}
