import React from 'react'
import TitleHeader from '../components/TitleHeader'
import TechIcon from '../components/Models/TechLogos/TechIcon'
import { techStackIcons, techStackImgs } from '../constants'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'

const TechStack = () => {
  useGSAP(() => {
    gsap.fromTo('.tech-card', { v: 50, opacity: 0 }, {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: 'power2.inOut',
      stagger: 0.2,
      scrollTrigger: {
        trigger: '#skills',
        start: 'top center'
      }
    })
  })
  return (
    <div id='skills' className='flex-center section-padding'>
      <div className='w-full h-full md:px-10 px-5'>
        <TitleHeader
          title="My Preferred Tech Stack"
          sub="The Skills I bring to the Table"
        />

        <div className='tech-grid'>
          {techStackIcons.map((icon) => (
            <div key={icon.name} className='card-border tech-card overflow-hidden group xl:rounded-full rounded-lg'>
              <div className='tech-card animated-bg' />
              <div className='tech-card-content'>
                <div className='tech-icon-wrapper'>
                  <TechIcon model={icon} />
                </div>
                <div className='padding-x w-full'>
                  <p>{icon.name}</p>
                </div>
              </div>
            </div>
          ))}
{/* if we dont have 3d images so we can go with simple image */}
          {/* {techStackImgs.map((icon) => (
            <div key={icon.name} className='card-border tech-card overflow-hidden group xl:rounded-full rounded-lg'>

              <div className='tech-card-animated-bg' />
              <div className='tech-card-content'>
                <div className='tech-icon-wrapper'>
                  <img src={icon.imgPath} alt="" />
                </div>
                <div className='padding-x w-full'>
                  <p>{icon.name} </p>
                </div>
              </div>
            </div>
          ))} */}
          
        </div>
      </div>
    </div>
  )
}

export default TechStack