import React, { useEffect, useState } from 'react'
import {  useNavigate } from 'react-router'

function AddModel() {
    const [data,setData]= useState(()=> {
        const localData = localStorage.getItem("expenseData")
        const parseDtata = JSON.parse(localData)
        return parseDtata !=null? parseDtata: []
    })
    const [amount,setAmount]= useState(0)
    const [desc,setDesc]= useState("")
    const [category,setCategory]= useState("Food & Dinning")
    const [date,setDate]= useState()

    const navigate = useNavigate()

    
    const editData = localStorage.getItem("editData")
    const parsedData = JSON.parse(editData)

    useEffect(()=>{
        if(parsedData != null){
            setAmount(parsedData.amount)
        setCategory(parsedData.category)
        setDate(parsedData.date)
        setDesc(parsedData.desc)
        }
    },[])

    const handleSubmit =(event)=>{
        event.preventDefault()  
        if(editData){
           const updatedData =  data.map((item)=> item.desc == parsedData.desc? {...item, amount, category, date, desc}: item)
           localStorage.setItem("expenseData", JSON.stringify(updatedData))
           localStorage.removeItem("editData")
           navigate("/")
        }else{
            if(amount== undefined || desc == "" || date== undefined){
            alert("Please provide all details.")
        }else{
            const singleData = {
                amount, desc, category, date
            }
            setData([singleData,...data])
            
            setAmount()
            setDesc("")
            setDate()
            setAmount(0)
            navigate("/")
        }
        }
    }
    const handleCancel = (event)=>{
        event.preventDefault()
        localStorage.removeItem("editData")
        navigate("/")
        }

    useEffect(()=>{
       localStorage.setItem("expenseData", JSON.stringify(data))
    },[data])
  return (
    <>
        <div className="fixed inset-0 flex items-center justify-center backdrop-blur-md ">
            <div className=' border border-gray-300 p-5 rounded-xl bg-white'>
                <h1 className='font-bold'>Add New Expense</h1>
                <form className='flex flex-col gap-5'>
                    <div className='flex flex-col text-[14px]'>
                        <label className='font-bold'>Amount ($)</label>
                        <input 
                        type="number" 
                        value={amount}
                        onChange={(e)=> setAmount(Number(e.target.value))}
                        className='bg-gray-100  p-2 rounded-md'
                        placeholder='0.00' />
                    </div>
                    <div className='flex flex-col text-[14px]'>
                        <label className='font-bold'>Description</label>
                        <textarea 
                        value={desc}
                        onChange={(e)=> setDesc(e.target.value)}
                        className='bg-gray-100  p-2 rounded-md'
                        placeholder='Enter expense description...' />
                    </div>
                    <div className='flex flex-col text-[14px]'>
                        <label className='font-bold'>Category </label>
                        <select
                        onChange={(e)=> setCategory(e.target.value)}
              className="bg-gray-200 text-[14px] px-2 py-2 rounded-r-md"
              >
                <option value="All Categories" disabled>Select a  category</option>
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
                    <div className='flex flex-col text-[14px]'>
                        <label className='font-bold'>Date</label>
                        <input 
                        onChange={(e)=> setDate(e.target.value)}
                        type="date" 
                        className='bg-gray-100  p-2 rounded-md'
                         />
                    </div>
                    <div className='flex gap-2 justify-between text-[14px]'>
                        <button
                        onClick={(event)=>handleSubmit(event)}
                        className='bg-black text-white px-10 py-2 rounded-md w-full'>{parsedData != null?"Update Expense": "Add Expense"}</button>
                        <button
                        onClick={(event)=> handleCancel(event)}
                        className=' px-10 py-2 border border-gray-300 hover:bg-gray-100 hover:cursor-pointer rounded-md w-full'>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    </>
  )
}

export default AddModel