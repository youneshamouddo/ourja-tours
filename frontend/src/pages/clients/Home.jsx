import React from 'react'
import Carousel from '../../components/clients/Carousel';
import About from '../../components/clients/About';
import Fact from '../../components/clients/Fact';
import Service from '../../components/clients/Service';

export default function Home() {
  return (
    <>
      <Carousel/>
      <About/>
      <Fact/>
      <Service/>
    </>
  )
}
