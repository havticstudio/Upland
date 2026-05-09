import React from "react";
import Li from "../components/Li";
import { LuDot } from "react-icons/lu";
import { FiSmartphone } from "react-icons/fi";
import Link from "next/link";

const Navbar = () => {
  return (
    <div className=" absolute w-full">
      <div className=" max-w-[1780px] justify-between flex items-center mx-auto pt-[60px]"> 
        <div className="">
          <Link href="/">
            <img src="/Logo.svg" alt="LOGO CAN NOT FOUND" className="cursor-pointer" />
          </Link>
        </div>
        <div className="w-[1082px]">
          <ul className=" text-white flex items-center justify-start gap-[30px]">
            <Li className={` font-Darker`} href={`/blog`} liText={`Blog`}/>
            <LuDot className=" text-gray-400 text-[24px]" />
            <Li className={` font-Darker`} href={`/download`} liText={`Download app`}/>
            <LuDot className=" text-gray-400 text-[24px]" />

            <Li className={` font-Darker`} href={`/ui-screens`} liText={`UI screens`}/>
            <LuDot className=" text-gray-400 text-[24px]" />

            <Li className={` font-Darker`} href={`/testimonials`} liText={`Testimonials`}/>
            <LuDot className=" text-gray-400 text-[24px]" />

            <Li className={` font-Darker`} href={`/faq`} liText={`FAQ`}/>
            <LuDot className=" text-gray-400 text-[24px]" />

            <button className=" text-red border-red border rounded-full px-5 py-1 font-Roboto font-medium">Free trial</button>

          </ul>
        </div>
        <div className=" flex items-center gap-2"><FiSmartphone className=" text-red text-[20px]" /> <h1 className=" text-white font-Roboto font-medium">+1 742 65 84 122</h1></div>
      </div>
    
    </div>
  );
};

export default Navbar;
