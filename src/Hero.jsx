import React from 'react'
import heroImg from './assets/CodingImg.svg'

const Hero = () => {
  return (
    <section className="hero">
        <div className="hero-center">
            <div className="hero-title">
                <h1>Contentful CMS</h1>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus a consectetur sint quo quasi atque obcaecati quod similique cupiditate provident! Maxime nam qui in sequi velit libero molestiae commodi voluptatibus.
                    Ea, aperiam laudantium. In eaque quod, quidem aut molestiae fugit. Itaque cum ipsa rerum nisi adipisci tenetur, alias sunt ut et deserunt cupiditate labore similique optio. Fugiat corporis repellendus labore.
                </p>
            </div>
            <div className="img-container">
                <img src={heroImg} alt="hero image" className='img'/>
            </div>
        </div>
    </section>
  )
}

export default Hero