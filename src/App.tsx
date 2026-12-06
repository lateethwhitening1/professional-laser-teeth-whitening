/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {AboutAndOptionsSection} from './components/AboutAndOptionsSection';
import {ContactBookingSection} from './components/ContactBookingSection';
import {FaqAndGuidesSection} from './components/FaqAndGuidesSection';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ProcessSection} from './components/ProcessSection';
import {ServiceAreasSection} from './components/ServiceAreasSection';
import {WhyChooseSection} from './components/WhyChooseSection';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#0B1F3A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0A58CA] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <HeroSection />
        <AboutAndOptionsSection />
        <WhyChooseSection />
        <ProcessSection />
        <ServiceAreasSection />
        <FaqAndGuidesSection />
        <ContactBookingSection />
      </main>

      <Footer />
    </div>
  );
}
