import Navbar from "./components/Navbar"
import { LuDollarSign } from "react-icons/lu";
import { CiCalendarDate } from "react-icons/ci";
import { BsGraphUpArrow } from "react-icons/bs";
import { RiPieChart2Line } from "react-icons/ri";
import { IoAddOutline } from "react-icons/io5";
import { CiFilter } from "react-icons/ci";
import AddModel from "./components/AddModel";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaRegEdit } from "react-icons/fa";
import { useEffect, useState } from "react";


function App() {
  
  const [totalAmount,setAmount]=useState(0)
  const [toggle,setToggle]= useState(false)
  const [data,setData]= useState(()=> {
    const data = localStorage.getItem("expenseData")
  const parseData = JSON.parse(data)
  return parseData != null? parseData: []
  })
  console.log(data)

  useEffect(() => {
  let total = 0

  data.forEach(item => {
    total += Number(item.amount)
  })

  setAmount(total)
}, [data])

const deleteItem = (price)=>{
  const refinedData = data.filter((item) => item.desc =! price)
  setData(refinedData)
}

  return (
   <>
      <Navbar />
      {toggle? <AddModel setToggle={setToggle} />:""}
      <div className="px-44 py-8 bg-gray-100 h-[90.5vh]">
        <div className="grid grid-cols-4 gap-6">
          <div className="border border-gray-300 bg-white px-5 py-6 rounded-xl">
          <div className="flex items-center justify-between mb-6">
            <p className="font-semibold">Total Expenses</p>
            <LuDollarSign  className="text-gray-400"/>
          </div>
          <p className="font-bold text-2xl">{
              totalAmount
            }</p>
          </div>
          <div className="border border-gray-300 bg-white px-5 py-6 rounded-xl">
          <div className="flex items-center justify-between mb-6">
            <p className="font-semibold">This Month</p>
            <CiCalendarDate className="text-gray-400"/>
          </div>
          <p className="font-bold text-2xl">$2000</p>
          </div>
          <div className="border border-gray-300 bg-white px-5 py-6 rounded-xl">
          <div className="flex items-center justify-between mb-6">
            <p className="font-semibold">Total Transactions</p>
            <BsGraphUpArrow  className="text-gray-400"/>
          </div>
          <p className="font-bold text-2xl">{data.length}</p>
          </div>
          <div className="border border-gray-300 bg-white px-5 py-6 rounded-xl">
          <div className="flex items-center justify-between mb-6">
            <p className="font-semibold">Categories</p>
            <RiPieChart2Line   className="text-gray-400"/>
          </div>
          <p className="font-bold text-2xl">2</p>
          </div>
         
        </div>
         <div className="flex items-center justify-between text-[14px] py-8">
            <div className="flex pl-1 pr-3 py-1 gap-1  bg-gray-200 font-semibold rounded-full">
              <button className="bg-white px-3 py-1 rounded-full ">Expenses</button>
              <button>Analytics</button>
            </div>
            <button 
            onClick={()=> setToggle(true)}
            className="flex items-center font-semibold gap-2 px-3 py-2 bg-black text-white rounded-md">
            <IoAddOutline />
            <span>Add Expenses</span>
            </button>
          </div>
          <div className="flex flex-col gap-5 bg-white px-8 py-5 rounded-xl border border-gray-300">
            <h1 className="mb-1">Expense History</h1>
            <div className="flex items-center justify-between gap-5">
              <input 
              type="text" 
              className="w-full bg-gray-200 text-[14px] pl-10 py-2 rounded-md focus:outline-gray-400"
              placeholder="Search expenses..." />
              <div className="flex items-center gap-3 ">
                <div className="flex items-center ">
                  <button className="text-[20px] bg-gray-200 pl-2 py-2 rounded-l-md">

                <CiFilter />
                  </button>
              <select
              className="bg-gray-200 text-[14px] px-2 py-2 rounded-r-md"
              >
                <option value="All Categories">All Categories</option>
                <option value="Food & Dinning">Food & Dinning</option>
                <option value="Transportation">Transportation</option>
                <option value="Shopping">Shopping</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Bills & Utilites">Bills & Utilites</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Travel">Travel</option>
                <option value="Education">Education</option>
                <option value="Personal Care">Personal Care</option>
                <option value="Others">Others</option>
              </select>
              </div>
              <select
              className="bg-gray-200 text-[14px] px-2 py-2 rounded-md"
              > 
                <option value="">Date</option>
                <option value="">Date</option>
                <option value="">Amount</option>
                <option value="">Category</option>
              </select>
              </div>
            </div>
            <div className="text-[14px] mt-4">
            <table className="w-full">
              <thead>
              <tr className="flex items-center justify-between font-semibold pb-2 border border-t-0 border-x-0 border-b-gray-300">
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Actions</th>
              </tr>
              </thead>
              {
                data.map((item, index)=> <tbody key={index}>
              <tr className="flex items-center justify-between border border-t-0 border-x-0 border-b-gray-300 py-3">
                <td>{item.date}</td>
                <td className="font-semibold">{item.desc}</td>
                <td className="bg-orange-200 px-2 py-0.5 rounded-xl">{item.category}</td>
                <td>{item.amount}</td>
                <td>
                  <button className="border border-gray-300 p-1.5 px-2 text-[16px] rounded-md mr-2 hover:cursor-pointer"><FaRegEdit /></button>
                  <button
                  onClick={()=> deleteItem(item.amount)}
                  className="text-red-600 border border-gray-300 px-2 p-1.5 text-[16px] rounded-md hover:cursor-pointer"><RiDeleteBin6Line /></button>
                </td>
              </tr>
              </tbody>)
              }
            </table>
          </div>
          </div>
          
      </div>
      {/* <AddModel /> */}
   </>
  )
}

export default App
