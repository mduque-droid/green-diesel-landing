import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import Emergency from '@/components/sections/Emergency'
import Services from '@/components/sections/Services'
import Brands from '@/components/sections/Brands'
import WhyUs from '@/components/sections/WhyUs'
import VideoCarousel from '@/components/sections/VideoCarousel'
import Contact from '@/components/sections/Contact'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Emergency />
        <Services />
        <Brands />
        <WhyUs />
        <VideoCarousel />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
