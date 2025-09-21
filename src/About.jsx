import React from 'react'
import { products2 } from './data'
import Products from './Products'

const About = () => {
  return (
    <>
      <div className="container">
        <div className="row">
          <div className="left col-sm-6 col-12">
            <img className='img-1 mt-5 mb-5' src="/images/1.jpeg" alt="" />
          </div>
          <div className="right col-sm-6 col-12 mt-5 mb-5">
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nulla odit error facilis qui corporis iste!</p>

          </div>
        </div>
      </div>


      <div className="container">
        <div className="row">
          {
            products2.map((product) =>(
              <div className="col-lg-4 col-sm-6  col-12">
                <Products p = {product}/>
              </div>
            ))
          }
        </div>

      </div>

    </>
  )
}

export default About
