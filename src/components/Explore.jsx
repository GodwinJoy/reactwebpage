import React from 'react'
import { MdLocationPin } from "react-icons/md";
import { MdOutlineBedroomParent } from "react-icons/md";
import { MdCurrencyRupee } from "react-icons/md";




function Explore() {
  return (
    <>
        <div className="container mt-4">
            <h1 className='text-center my-4'>Our popular residences</h1>
      <div className="row">
        {/* Card 1 */}
        <div className="col-md-4">
          <div className="card shadow-lg">
            <img src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG91c2V8ZW58MHx8MHx8fDA%3D" className="card-img-top" alt="Card 1" height={'250px'}/>
            <div className="card-body">
              <h5 className="card-title text-center"><MdLocationPin fontSize={'30px'}/>Kakkanad,Ernakulam</h5>
              <p className="card-text text-center"><MdOutlineBedroomParent fontSize={'30px'}/>4 BHK</p>
              <p className='text-center fs-2'><MdCurrencyRupee fontSize={'30px'}/>1,15,000</p>
              <a href="#" className="btn btn-primary d-grid mx-5">Explore</a>
        
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-4">
          <div className="card shadow-lg">
            <img src="https://png.pngtree.com/thumb_back/fh260/background/20230617/pngtree-overview-of-a-modern-luxurious-house-project-in-3d-render-image_3625727.jpg" className="card-img-top" alt="Card 2" height={'250px'}/>
            <div className="card-body">
              <h5 className="card-title text-center"><MdLocationPin fontSize={'30px'}/>Thrissur,Kerala</h5>
              <p className="card-text text-center"><MdOutlineBedroomParent fontSize={'30px'}/>3BHK</p>
              <p className='text-center fs-2'><MdCurrencyRupee fontSize={'30px'}/>95,000</p>
              <a href="#" className="btn btn-primary d-grid mx-5">Explore</a>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-4">
          <div className="card shadow-lg">
            <img src="https://cdn.wallpapersafari.com/58/71/Gqfraw.jpg" className="card-img-top" alt="Card 3" height={'250px'} />
            <div className="card-body">
              <h5 className="card-title text-center"><MdLocationPin fontSize={'30px'}/>Kozhikode,Kerala</h5>
              <p className="card-text text-center"><MdOutlineBedroomParent fontSize={'30px'}/>3BHK</p>
              <p className='text-center fs-2'><MdCurrencyRupee fontSize={'30px'}/>85,000</p>
              <a href="#" className="btn btn-primary d-grid mx-5">Explore</a>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
 
  )
}

export default Explore