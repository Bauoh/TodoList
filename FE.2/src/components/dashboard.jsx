import { IoAdd } from "react-icons/io5";
import { FaInbox } from "react-icons/fa";
import { CiCalendar } from "react-icons/ci";
import { IoCalendarNumberOutline } from "react-icons/io5";
import { FaCheck } from "react-icons/fa";
import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router";
import Card from "./card";
import Cookies from "js-cookie";

const Dashboard = ({ onAddTask, isOpen }) => {


  return (
    <div className="flex flex-col w-72 h-screen bg-gray-50 border-r border-gray-200 text-gray-700 font-sans">
      <div className="flex justify-between items-center p-4 border-b border-gray-200">
        <div className="flex items-center text-sm font-semibold text-gray-800">
          <span className="bg-red-700 text-white rounded-full w-8 h-8 flex items-center justify-center mr-2 text-base">
            B
          </span>
          Bauoh
          <svg
            className="w-3 h-3 ml-1 text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            ></path>
          </svg>
        </div>
      </div>

      <div onClick={onAddTask} className="p-3">
        <button className="flex justify-center items-center w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-lg transition duration-150">
          <IoAdd className="w-5 h-5 mr-2" />
          Add task
          <span className="ml-auto text-xl font-serif">~</span>{" "}
        </button>
      </div>

      <div className="flex flex-col space-y-1 px-2">
        <div className="flex items-center p-2 rounded-md text-red-700 font-semibold cursor-pointer hover:bg-gray-200">
          <FaInbox className="w-5 h-5 mr-3" />
          <Link to="/">Home</Link>
          <span className="ml-auto text-xs font-normal bg-white px-1 rounded text-red-600"></span>
        </div>

        <div className="flex items-center p-2 rounded-md hover:bg-gray-200 cursor-pointer text-red-600">
          <CiCalendar className="w-5 h-5 mr-3" />
          <Link to="/today">Today</Link>
          <span className="ml-auto text-xs font-normal text-red-600"></span>
        </div>

        <div className="flex items-center p-2 rounded-md hover:bg-gray-200 cursor-pointer text-gray-600">
          <IoCalendarNumberOutline className="w-5 h-5 mr-3" />
          <Link to="/upcoming">Upcoming</Link>
        </div>

        <div className="flex items-center p-2 rounded-md hover:bg-gray-200 cursor-pointer text-gray-600">
          <FaCheck className="w-5 h-5 mr-3" />
          <Link to="/complete">Complete</Link>
        </div>
      </div>
      <div className="flex justify-center flex-col w-4/5 absolute top-1/8 -left-1">
      </div>
    </div>
  );
};

export default Dashboard;
