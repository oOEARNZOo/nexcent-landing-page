import React from 'react'
import { HiOutlineArrowNarrowRight } from "react-icons/hi";

function Demo() {
  return (
    <div className='bg-[#f5f7fa] py-10 flex justify-center text-center'>
      <div>
        <h3 className='text-[#263238] text-[4rem] font-bold leading-[1]'>Pellentesque suscipit <br /> fringilla libero eu.</h3>
        <a className="inline-flex justify-center items-center py-3 px-8 mt-5 bg-[#4caF4F] text-white rounded-md" href='#'>Get a demo <HiOutlineArrowNarrowRight className='ml-2' /></a>
      </div>

    </div>
  )
}

export default Demo