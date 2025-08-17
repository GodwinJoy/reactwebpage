import React from 'react'
import { IoHomeOutline } from "react-icons/io5";
import Tooltip from '@mui/material/Tooltip';

function Header() {
    const information='Our Rental Home Service is designed to make finding your dream home simple, reliable, and stress-free. Whether you are looking for a cozy apartment, a spacious family home, or a fully furnished rental for short or long stays, we’ve got you covered.'
  return (
    <div >
        <nav className="navbar bg-dark shadow-lg">
            <div className="container-fluid text-light">
                <a className="navbar-brand text-light"><IoHomeOutline fontSize='30px' className='me-2' />Home Rentals</a>
                <div>
                    <ul type='none' className="d-flex me-auto mb-2 mb-lg-0 
                    ">
                        <li className="nav-item"><a className="nav-link active me-2" aria-current="page" href="#">Home</a>
                        </li>
                        <li className="nav-item"><a className="nav-link me-2" href="#"><Tooltip title={information}>Info</Tooltip></a>
                        </li>
                        <li className="nav-item"><a className="nav-link me-2" href="#">Gallery</a>
                        </li>
                        <li className="me-2"><a className="nav-link" href="#" id='contact'>Contact Us</a>
                        </li>
                    </ul>
                </div>
                <form class="d-flex" role="search">
                    <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
                    <button class="btn btn-outline-secondary" type="submit">Search</button>
                </form>
            </div>
        </nav>
    </div>
  )
}

export default Header