import React from 'react'
import { FaWhatsapp } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";
import { CiFacebook } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa";



function Footer() {
  return (
    <div className='bg-primary' >
    <div className="container">
        <div className="row my-5 ">
            <div className="col-6 text-light mt-5">
                <h1>Contact Us</h1>
                <ul type='none' className='fs-5 mt-3'>
                    <li><CiFacebook fontSize={'30px'}/> Facebook</li>
                    <li> <FaWhatsapp fontSize={'30px'}/>Whatsapp</li>
                    <li><BiLogoGmail fontSize={'30px'}/> Gmail</li>
                    <li><FaInstagram fontSize={'30px'}/> Instagram</li>
                </ul>
            </div>
            <div className="col-6">
               <h1 className='text-center text-light mt-5'>Haven't signed up yet?</h1>
               <div className='d-flex'>
                 <input className='form-control my-5 me-2 p-2' type="text" placeholder='Enter your email here' />
                <button className='btn btn-secondary form-control p-2 my-5'>Sign Up</button>
               </div>
            </div>
            </div>

        <div className="row my-5 ">
            <div className="col-6 text-light fs-5">
                <ul type='none' className='my-5 d-flex justify-content-between align-items-center w-100'>
                   <li>Settings</li>
                    <li>Billings</li>
                    <li>Notifications</li>
                </ul>
            </div>
            <div className="col-6 text-light">
                <ul type='none' className='my-5 d-flex justify-content-evenly align-items-center w-100'>
                   <li>Properties</li>
                    <li>Services</li>
                    <li>Blog</li>
                    <li>Shop</li>
                </ul>

            </div>
            </div>

        </div>



    </div>
  )
}

export default Footer