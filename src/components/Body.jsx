import React from 'react'

function Body() {
  return (
    <>
    <section className='vh-100' id='part1'>
      <div id='row1' className=" row pt-5">
        <div className="col-12 col-md-2"></div>
        <div className="col-12 col-md-8 box border shadow-lg  py-5 rounded mt-5 text-center text-dark" style={{backgroundColor:"rgb(255,255,255,0.3)"}}>
          <h3>A place to call Home</h3>
          <h1 className='fs-1'>Discover Your Dream Home</h1>
          <p className='fs-5'>We help you get your dream house with us.</p>
          
          <button className='btn btn-dark m-2 p-3'>Explore now</button>
          
        </div>
        <div className="col-12 col-md-2"></div>
      </div>
      </section>

    </>
  )
}

export default Body