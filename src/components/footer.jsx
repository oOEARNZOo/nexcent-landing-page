import React from 'react'
import { FaRegPaperPlane, FaInstagram, FaDribbble, FaTwitter, FaYoutube } from 'react-icons/fa6'
import logoWhite from '../assets/img/logo-white.png'

function footer() {
    return (
        <div className='bg-[#263238] py-20'>

            {/* กล่องที่ 1 */}
            <div className='container mx-auto max-w-[1320px]'>
                <div className='grid grid-cols-1 m-10 md:m-0 md:grid-cols-2'>
                    <div>
                        <img src={logoWhite} alt="" />
                        <p className='my-10 text-white'>
                            สร้างโดย Chanatip Tonngern - Civil Engineer & Front-End Developer<br />
                            © 2025 Nexcent Landing Page. สำหรับการศึกษาเท่านั้น
                        </p>
                        <ul className='flex mb-5 md:flex-row'>
                            <li className='mr-[1rem]'><a className='text-white text-[1.5rem]' href='#'><FaInstagram /></a></li>
                            <li className='mr-[1rem]'><a className='text-white text-[1.5rem]' href='#'><FaDribbble /></a></li>
                            <li className='mr-[1rem]'><a className='text-white text-[1.5rem]' href='#'><FaTwitter /></a></li>
                            <li className='mr-[1rem]'><a className='text-white text-[1.5rem]' href='#'><FaYoutube /></a></li>
                        </ul>
                    </div>

                    {/* กล่องที่ 2 */}
                    <div className='grid grid-cols-1 md:grid-cols-3'>
                        <div>
                            <h4 className='text-[1.25rem] text-white font-semibold'>Company</h4>
                            <ul className='flex flex-col mb-5'>
                                <li className='mt-2'><a href='#' className='text-white text-[0.875rem]'>About</a></li>
                                <li className='mt-2'><a href='#' className='text-white text-[0.875rem]'>Blog</a></li>
                                <li className='mt-2'><a href='#' className='text-white text-[0.875rem]'>Contact us</a></li>
                                <li className='mt-2'><a href='#' className='text-white text-[0.875rem]'>Pricing</a></li>
                                <li className='mt-2'><a href='#' className='text-white text-[0.875rem]'>Testimonials</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className='text-[1.25rem] text-white font-semibold'>Support</h4>
                            <ul className='flex flex-col mb-5'>
                                <li className='mt-2'><a href='#' className='text-white text-[0.875rem]'>Terms of service</a></li>
                                <li className='mt-2'><a href='#' className='text-white text-[0.875rem]'>Legal</a></li>
                                <li className='mt-2'><a href='#' className='text-white text-[0.875rem]'>Privacy policy</a></li>
                                <li className='mt-2'><a href='#' className='text-white text-[0.875rem]'>Status</a></li>
                                <li className='mt-2'><a href='#' className='text-white text-[0.875rem]'>Help center</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className='text-[1.25rem] text-white font-semibold'>Stay up to date</h4>
                            <form action="" className='flex mt-5'>
                                <div className='relative'>
                                    <input type='text' className='bg-white/20 text-white text-[0.875rem] px-4 py-2 rounded-md' placeholder='Your email address' />
                                    <button className='absolute top-[10px] right-[10px] cursor-pointer' type='submit'><FaRegPaperPlane className='text-white' /></button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default footer