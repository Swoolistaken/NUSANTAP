import React from "react";
import { Link } from "react-router-dom";
import Nusantap from "../assets/Logo/Nusantap2.png";
import Logo1 from "../assets/Logo/logoOren.png";
import Button from "./Button";
export default function NavBar() {
  return (
    <div className="flex justify-center ">
      <div className="h-33 bg-white flex items-center gap-[350px]  font-DMsans">
        <div className="flex gap-3 ">
          <img src={Logo1} alt="Logo1" className="h-13" />
          <img src={Nusantap} alt="NusantapLogo" className="h-11  mt-2" />
        </div>
        <div className="gap-4 flex">
          <div className="bg-[#DBDFD0]  rounded-3xl pr-3 pl-3 ">
            <Link to="/" className="text-[#2C2F24]  font-semibold">
              Home
            </Link>
          </div>
          <div>
            <Link to="/" className=" text-[#2C2F24] font-semibold">
              About
            </Link>
          </div>
          <div>
            <Link to="/" className=" text-[#2C2F24] font-semibold">
              Menu
            </Link>
          </div>
          <div>
            <Link to="/" className="text-[#2C2F24] font-semibold">
              Pages
            </Link>
          </div>
          <div>
            <Link to="/" className="text-[#2C2F24] font-semibold">
              Contact
            </Link>
          </div>
        </div>
        <div className="mr-50">
          <Button className="pt-[12px] pb-[12px] pr-[24px] pl-[24px]">
            Ikut Terlibat
          </Button>
        </div>
      </div>
    </div>
  );
}
