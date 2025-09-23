import React from "react";
import Italian from "../assets/Logo/Italian.png";
import Button from "./Button";
import Card from "./Card";
import image from '../assets/Logo/image.png'

function Hero() {
  return (
    <div>
      <div
        className="w-full h-[1384px] bg-cover bg-center  justify-center items-center "
        style={{ backgroundImage: ` url(${Italian})` }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,2)_16%,rgba(255,255,255,0)_35%)] mt-[200px]"></div>
        <div className="">
            <h1 className="pt-[300px] relative z-1 text-[#2C2F24] text-8xl font-normal font-Playfair text-center">
              <div className="">Makanan Lebih</div>
              <div>Bermakna, Kurangi</div>
              <div>Sisa, Bantu Sesama</div>
            </h1>
        </div>

        <div className="text-center">
            <p className="font-DMsans mt-4 text-[20px] relative">
                <span>Menghubungkan makanan berlebih dengan yang </span>
                <p>membutuhkan. Hemat, sehat, dan berdaya bersama. </p>
            </p>
        </div>

        <div className=" mt-13 relative flex justify-center gap-3">
                    <div>
                         <Button className="bg-[#7A2E11] border-0 text-white font-normal text-[16px] pr-[32px] pl-[32px] pt-[20px] pb-[20px]">
                        Mulai Donasi
                        </Button>
                    </div>
                   <div>
                      <Button className="text-[16px] pr-[32px] pl-[32px] pt-[20px] pb-[20px]">
                        Cari Makanan?
                    </Button>
                   </div>
                  
        </div>
                <div className=" mt-[400px] flex justify-center gap-[24px] font-DMsans  text-[#2C2F24]">
                    <div>
                        <Card className="bg-white justify-center text-center w-[362px] h-[362px]">
                                <h1 className="text-[96px] font-bold">
                                   200
                                </h1>
                                <p className="text-[24px]"> 
                                    Donasi Makanan
                                </p>
                        </Card>
                    </div>
                    
                    <div>
                          <Card className="bg-white justify-center text-center w-[362px] h-[362px]">
                                <h1 className="text-[96px] font-bold">
                                    123,456
                                </h1>
                                <p className="text-[24px]"> 
                                    Orang Terdampak
                                </p>
                        </Card >
                    </div>
                    
                    <div>
                          <Card className="bg-white justify-center text-center w-[362px] h-[362px]">
                                <h1 className="text-[96px] font-bold">
                                    1,234
                                </h1>
                                <p className="text-[24px]"> 
                                    Ton Makanan Terselamatkan
                                </p>
                        </Card>
                    </div>
                    
                </div>
        
      </div>
      
    </div>
  );
}

export default Hero;
