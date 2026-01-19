import AddModel from "../components/AddModel";
import { LuDollarSign } from "react-icons/lu";
import { CiCalendarDate } from "react-icons/ci";
import { BsGraphUpArrow } from "react-icons/bs";
import { RiPieChart2Line } from "react-icons/ri";
import { IoAddOutline } from "react-icons/io5";
import { CiFilter } from "react-icons/ci";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaRegEdit } from "react-icons/fa";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";

function Home() {
  const [filterData, setFilterData] = useState([]);
  const [totalAmount, setAmount] = useState(0);
  const [toggle, setToggle] = useState(false);
  const [filterCategory, setFilterCategory] = useState("All Categories");
  const [searchParams, setSearchParams] = useState("");
  const [totalCategory,setTotalCategory]= useState(0)
  const [data, setData] = useState(() => {
    const data = localStorage.getItem("expenseData");
    const parseData = JSON.parse(data);
    return parseData != null ? parseData : [];
  });

  const navigate = useNavigate();

  useEffect(() => {
    let total = 0;
    data.forEach((item) => {
      total += Number(item.amount);
    });
    setAmount(total);
    
    const uniqueCategory = [...new Set(data.map(item => item.category))]
    setTotalCategory(uniqueCategory.length)
  }, [data]);

 

  const handleEdit = (item) => {
    localStorage.setItem("editData", JSON.stringify(item));
    navigate("/add");
  };

  const deleteItem = (desc) => {
    alert("Are you want to delete data?");
    const refinedData = data.filter((item) => item.desc != desc);
    localStorage.setItem("expenseData", JSON.stringify(refinedData));
    setData(refinedData);
  };
  useEffect(() => {
    let temp = data;
    if (filterCategory !== "All Categories") {
      temp = data.filter((item) => item.category == filterCategory);
    }

    if (searchParams != "") {
      temp = data.filter((item) =>
        item.desc
          .toLowerCase()
          .trim()
          .includes(searchParams.toLowerCase().trim()),
      );
    }
    setFilterData(temp);
  }, [data, filterCategory, searchParams]);

  return (
    <>
      {toggle ? <AddModel setToggle={setToggle} /> : ""}
      <div className="px-44 py-8 bg-gray-100 ">
        <div className="grid grid-cols-4 gap-6">
          <div className="border border-gray-300 bg-white px-5 py-6 rounded-xl">
            <div className="flex items-center justify-between mb-6">
              <p className="font-semibold">Total Expenses</p>
              <LuDollarSign className="text-gray-400" />
            </div>
            <p className="font-bold text-2xl">${totalAmount}</p>
          </div>
          <div className="border border-gray-300 bg-white px-5 py-6 rounded-xl">
            <div className="flex items-center justify-between mb-6">
              <p className="font-semibold">This Month</p>
              <CiCalendarDate className="text-gray-400" />
            </div>
            <p className="font-bold text-2xl">$2000</p>
          </div>
          <div className="border border-gray-300 bg-white px-5 py-6 rounded-xl">
            <div className="flex items-center justify-between mb-6">
              <p className="font-semibold">Total Transactions</p>
              <BsGraphUpArrow className="text-gray-400" />
            </div>
            <p className="font-bold text-2xl">{data.length}</p>
          </div>
          <div className="border border-gray-300 bg-white px-5 py-6 rounded-xl">
            <div className="flex items-center justify-between mb-6">
              <p className="font-semibold">Categories</p>
              <RiPieChart2Line className="text-gray-400" />
            </div>
            <p className="font-bold text-2xl">{totalCategory}</p>
          </div>
        </div>
        <div className="flex items-center justify-between text-[14px] py-8">
          <div className="flex pl-1 pr-3 py-1 gap-1  bg-gray-200 font-semibold rounded-full">
            <button className="bg-white px-3 py-1 rounded-full ">
              Expenses
            </button>
            <button>Analytics</button>
          </div>
          <button
            onClick={() => setToggle(true)}
            className="flex items-center font-semibold gap-2 px-3 py-2 bg-black text-white rounded-md"
          >
            <IoAddOutline />
            <Link to={"add"}>Add Expenses</Link>
          </button>
        </div>
        <div className="flex flex-col gap-5 bg-white px-8 py-5 rounded-xl border border-gray-300">
          <h1 className="mb-1">Expense History</h1>
          <div className="flex items-center justify-between gap-5">
            <input
              type="text"
              value={searchParams}
              onChange={(e) => setSearchParams(e.target.value)}
              className="w-full bg-gray-200 text-[14px] pl-10 py-2 rounded-md focus:outline-gray-400"
              placeholder="Search expenses..."
            />
            <div className="flex items-center gap-3 ">
              <div className="flex items-center ">
                <button className="text-[20px] bg-gray-200 pl-2 py-2 rounded-l-md">
                  <CiFilter />
                </button>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="bg-gray-200 text-[14px] px-2 py-2 rounded-r-md outline-none"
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
              <select className="bg-gray-200 text-[14px] px-2 py-2 rounded-md">
                <option value="">Date</option>
                <option value="">Date</option>
                <option value="">Amount</option>
                <option value="">Category</option>
              </select>
            </div>
          </div>
          <div>
            <div className="text-[14px] mt-4">
              <div className="grid grid-cols-5 font-semibold pb-2 border-b border-gray-300">
                <div>Date</div>
                <div>Description</div>
                <div>Category</div>
                <div>Amount</div>
                <div className="text-right">Actions</div>
              </div>
              {filterData.length === 0 ? (
                <p className="text-center mt-4">No expenses available</p>
              ) : (
                filterData.map((item, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-5 items-center border-b border-gray-300 py-3"
                  >
                    <div>{item.date}</div>

                    <div className="font-semibold truncate">{item.desc}</div>

                    <div>
                      <span className="bg-orange-200 px-2 py-0.5 rounded-xl">
                        {item.category}
                      </span>
                    </div>

                    <div>${item.amount}</div>

                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="border border-gray-300 p-1.5 px-2 text-[16px] rounded-md"
                      >
                        <FaRegEdit />
                      </button>

                      <button
                        onClick={() => deleteItem(item.desc)}
                        className="text-red-600 border border-gray-300 p-1.5 px-2 text-[16px] rounded-md"
                      >
                        <RiDeleteBin6Line />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
