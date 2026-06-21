import { CurrencyProvider } from './context/CurrencyContext';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import TrustStrip from './sections/TrustStrip';
import Services from './sections/Services';
import WhyUs from './sections/WhyUs';
import Testimonials from './sections/Testimonials';
import Booking from './sections/Booking';
import FAQ from './sections/FAQ';
import Footer from './sections/Footer';

export default function App() {
  return (
    <CurrencyProvider>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <WhyUs />
        <Testimonials />
        <Booking />
        <FAQ />
      </main>
      <Footer />
    </CurrencyProvider>
  );
}
