import React from 'react'
import Hero from '../../Components/Hero/Hero'
import Services from '../../Components/Services/Services'
import WhyUs from '../../Components/WhyUs/WhyUs'
const HomePage = () => {
  return (
    <div className='HomePage'>
        <Hero/>
        <Services/>
        <WhyUs/>
    </div>
  )
}

export default HomePage