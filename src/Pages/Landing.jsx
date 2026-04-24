import React from 'react'
import HeaderComponent from '../Components/HeaderComponents/HeaderComponent';
import AboutUs from '../Components/BodyComponents/AboutUs';
import Portfolio from '../Components/BodyComponents/Portfolio';
import Contact from '../Components/BodyComponents/Contact';
import Footer from '../Components/BodyComponents/Footer';

const Landing = () => {
  return (
    <>
      <HeaderComponent />
      <AboutUs />
      <Portfolio />
      <Contact />
      <Footer />
    </>
  );
}

export default Landing