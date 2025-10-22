import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductViewer from './components/ProductViewer'
import { ScrollTrigger } from 'gsap/all';
import { gsap } from 'gsap';
import Showcase from './components/Showcase';
import Performance from './components/Performance';
import Features from './components/Features';
import Highlight from './components/Highlight';
import Footer from './components/Footer';
import FeatureTest from './components/FeatureTest';

gsap.registerPlugin(ScrollTrigger);
const App = () => {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProductViewer />
      {/* <FeatureTest /> */}
      <Showcase />
      <Performance />
      <Features />
      <Highlight />
      <Footer/>
    </main>
  )
}

export default App
