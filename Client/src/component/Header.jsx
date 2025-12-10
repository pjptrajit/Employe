import React from 'react'
import { NavLink } from 'react-router-dom'
import { IoReorderThreeOutline } from "react-icons/io5";
import { ImCross } from "react-icons/im";
import { useState } from 'react';

export const Header = () => {
  const link = [
    { name: "Home", path: "/" },
    { name: "Employe", path: "/employe" }
  ];

  const [open, setOpen] = useState(false);
  return (
    <div>
      <div className='w-full h-[10vh] flex justify-around items-center bg-blue-500 text-white font-bold'>

        <div>
          Logo
        </div>
        <div className='hidden md:flex gap-10'>
          {
            link.map((item, index) => (
              <a href={item.path} key={index}>{item.name}</a>
            ))
          }
        </div>

        <div className='md:hidden'>
          {/* Mobile Menu */
            <button onClick={() => { setOpen(!open) }} >{!open && <IoReorderThreeOutline size={25} />} </button>
            //{open ? <ImCross size={20} /> : <IoReorderThreeOutline size={25} />}
          }
        </div>

      </div>
      <div className={`md:hidden fixed top-0 left-0 h-full w-56 p-6 transform transition-transform duration-300-300 bg-gray-200 text-black
        ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        {/* Mobile Menu Items */}
        <div className='md:hidden flex flex-col gap-6 '>
          <div className='mb-5'>
            Logo
          </div>
          <div className='flex flex-col gap-6'>
            <button onClick={()=>{setOpen(!open)}}> <ImCross size={20} color='black'/> </button>
            {
              link.map((item, index) => (
                <a href={item.path} key={index}>{item.name}</a>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  )
}
