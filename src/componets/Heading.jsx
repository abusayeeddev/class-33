import React from 'react'

function Heading() {
  return (
    <div className=" w-330 mx-auto h-25 px-5 ">
        <div className="flex justify-between items-center min-h-20">

            <div className="">
                <a href="#" className=' font-bold text-[25px] text-amber-500'>LOGO..</a>
            </div>
            <div className="">
                <ul className='flex gap-6 justify-center text-[18px]  '>
                    <li><a href="#" className='font-medium relative duration-200 hover:text-amber-500 '>Home</a></li>
                    <li><a href="#" className='font-medium relative duration-200 hover:text-amber-500 '>Service</a></li>
                    <li><a href="#" className='font-medium relative duration-200 hover:text-amber-500 '>About Us</a></li>
                    <li><a href="#" className='font-medium relative duration-200 hover:text-amber-500 '>Blog</a></li>
                    <li><a href="#" className='font-medium relative duration-200 hover:text-amber-500 '>Contact Me</a></li>
                </ul>
            </div>
        </div>
    </div>
  )
}

export default Heading