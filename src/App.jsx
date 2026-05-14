import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import LogoMarquee from './components/LogoMarquee'
import Problems from './components/Problems'
import FeaturesTabs from './components/FeaturesTabs'
import VoiceDemo from './components/VoiceDemo'
import CallManagement from './components/CallManagement'
import EMRAgent from './components/EMRAgent'
import ChartDocumentation from './components/ChartDocumentation'
import Integrations from './components/Integrations'
import WhyChoose from './components/WhyChoose'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import PatientTestimonials from './components/PatientTestimonials'
import Headlines from './components/Headlines'
import CTA from './components/CTA'
import Footer from './components/Footer'


const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <LogoMarquee />
      <Problems />
      <FeaturesTabs />
      <VoiceDemo />
      <CallManagement />
      <EMRAgent />
      <ChartDocumentation />
      <Integrations />
      <WhyChoose />
      <Testimonials />
      <FAQ />
      <PatientTestimonials />
      <Headlines />
      <CTA />
      <Footer />
    </div>
  )
}

export default App