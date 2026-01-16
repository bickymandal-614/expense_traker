import React from 'react'
import { MdOutlineLogout } from "react-icons/md";

function Navbar() {
  return (
    <>
    <nav>
        <div className='flex justify-between px-44 border border-b-gray-300 py-4'>
          <h1 className='text-xl font-semibold'>ExpenseTracker</h1>
          <div className='flex items-center gap-4'>
            <p className='text-gray-500 text-[14px]'>Welcome, John Doe</p>
            <button className='flex items-center gap-2 font-semibold border border-gray-300 px-2 py-1 rounded-md'>
              <MdOutlineLogout />
              <span className='text-[14px]'>Logout</span>
            </button>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar