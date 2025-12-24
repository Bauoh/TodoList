import { IoAdd } from "react-icons/io5";
import { FaInbox } from "react-icons/fa";
import { CiCalendar } from "react-icons/ci";
import { IoCalendarNumberOutline } from "react-icons/io5";
import { FaCheck } from "react-icons/fa";
import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router";
import Card from "../components/card";
import DashBoard from "../components/dashboard";
import Cookies from "js-cookie";

const Home = ({ onAddTask, isOpen, onCardOpen, isFormAdd }) => {

  return (
    <div>
      <DashBoard onAddTask={onAddTask}/>
      <div className="flex justify-center flex-col w-4/5 absolute top-1/8 -left-1">
        <Card isOpen={isOpen} onCardOpen={onCardOpen} isFormAdd={isFormAdd} />
      </div>
    </div>
  );
};

export default Home;
