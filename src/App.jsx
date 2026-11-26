import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Interests from './components/Interests';
import ResumeSection from './components/ResumeSection';
import StrengthsShowcase from './components/StrengthsShowcase';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FBFBF9] text-[#121316] flex flex-col antialiased selection:bg-[#d9f99d] selection:text-[#14532d]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#121316] focus:text-white focus:rounded-md focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-lime-500 text-xs font-mono"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <Interests />
        <ResumeSection />
        <StrengthsShowcase />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
