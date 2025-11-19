import React,{ useState } from 'react'
import Logo from '../assets/img/logo-black.png'
import { FaBars } from 'react-icons/fa'

function Navbar() {
    const [toggle, setToggle] = useState(false);

    const updatateToggle = () => {
        setToggle(!toggle);
    }


  return (
    <nav className='bg-[#F5F7FA]'>
    <div className='container mx-auto max-w-[1320px] relative h-auto p-10 flex flex-col md:flex-row md:justify-between md:items-center md:h-[80px]'>
            <div>
                <a href="#">
                    <img src={Logo} alt="" />
                </a>
            </div>
  
            <ul className={`${!toggle ? 'hidden' : 'flex'} flex flex-col my-5 md:flex md:flex-row`}>
                <li className='my-2 md:mx-2'><a href="#">Home</a></li>
                <li className='my-2 md:mx-2'><a href="#">Service</a></li>
                <li className='my-2 md:mx-2'><a href="#">Fearture</a></li>
                <li className='my-2 md:mx-2'><a href="#">Testimonial</a></li>
                <li className='my-2 md:mx-2'><a href="#">FAQ</a></li>
            </ul>

            <ul className={`${!toggle ? 'hidden' : 'flex'} flex flex-col my-5 md:flex md:flex-row`}>
                <li className='my-2 md:mx-2'><a className='inline-flex justify-center items-center py-2 px-4 text-[#4caF4F] rounded-md' href="#">Login</a></li>
                <li className='my-2 md:mx-2'><a className='inline-flex justify-center items-center py-2 px-4 bg-[#4caF4F] text-white rounded-md' href="#">Sign up</a></li>
            </ul> 

            {/* Hamberger Icon */}
            <FaBars onClick={updatateToggle} className='absolute right-5 cursor-pointer text-xl md:hidden'/>

        </div>
    </nav>
  )
}

export default Navbar