import Logo from './assets/Group 1.svg'
import { IoSettingsOutline } from "react-icons/io5";
import { FaChevronDown } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import Large from "./assets/Noise (1).png"
import Medium from "./assets/Noise (2).png"
import Small from "./assets/Noise (3).png"
import Rain from "./assets/Rain.png"
import Drizzle from "./assets/Drizzle.png"
import Sunny from "./assets/Sunny.png"
import Cloudy from "./assets/Partly Cloudy.png"
import Thunder from "./assets/Thunderstorms.png"
import Snow from "./assets/Snow.png"
import Fog from "./assets/Fog.png"
import Over from "./assets/Overcast.png"

export default function App() {
  return (
    <div className="baba min-h-[1158px] w-full bg-[#02012C] flex justify-center">
      <div className="container flex flex-col  align-middle w-full px-4 md:px-6 lg:px-28 py-4 md:py-6 lg:py-12">
        <header className=' w-full flex flex-row justify-between h-fit '>
          <div className="left flex flex-row gap-[7px] items-center ">
            <img className='h-6 w-6 md:h-10 md:w-10 ' src={Logo} alt="" />
            <p className='font-mazen text-white flex font-bold text-[15px] md:text-2xl  '>Weather Now</p>
          </div>
          <div className="right h-[33px] w-[89px] md:h-[43px] md:w-[119px] bg-[#262540] rounded-lg px-2.5 py-2.5 md:px-4 md:py-[12.5px] flex items-center text-white gap-1.5 md:gap-2.5 cursor-pointer transition-[1000ms] hover:bg-[#1c1c32]">
            <IoSettingsOutline className='text-white h-4 w-4' />
            <p className='font-dm text-[14px] md:text-[16px]'>Units</p>
            <FaChevronDown />
          </div>
        </header>

        <h1 className='font-mazen font-bold text-[52px] text-center py-16 text-white'>How’s the sky looking today?</h1>

        <div className='relative flex gap-4 mx-auto flex-col md:flex-row max-w-full'>
          <FaSearch className='absolute text-[#D4D3D9] text-[20px] font-400 left-5 top-5' />
          <input id='search' className='h-14 w-[590px] bg-[#262540] border-0 outline-0 py-4 px-14 rounded-xl text-white font-dm font-medium max-w-full' type="text" placeholder="Search for a place..." />
          <div className='w-full md:w-[114px] h-14 rounded-xl bg-[#4658D9] text-[20px] font-dm font-medium text-white flex items-center justify-center'>Search</div>
        </div>
        <main className='w-full min-h-[693px] flex flex-col lg:flex-row lg:gap-[32px] justify-center mt-[48px] '>
          <div className='w-full lg:w-[800px] min-h-[693px]'>
            <div className='w-full rounded-[20px] h-[286px] relative flex'>
              <div className='h-full w-full absolute flex flex-col md:flex-row items-center justify-between p-[24px]'>
                <div className='flex flex-col g-[12px] '>
                  <p className='text-white font-dm font-[700] text-[28px] '>Berlin, Germany</p>
                  <p className='text-white'>Tuesday, Aug 5, 2025</p>
                </div>
                <div className='flex flex-row g-[20px]'>
                  <img className='w-[120px] h-[120px]' src={Sunny} alt="" />
                  <p className='text-white text-8xl font-[600]'>20°</p>
                </div>
              </div>
              <div className='h-full w-full'>
                <img className='hidden lg:flex  h-full w-full  rounded-[20px]' src={Large} alt="" />
                <img className='flex md:hidden lg:hidden  h-full w-full  rounded-[20px] ' src={Small} alt="" />
                <img className='hidden md:flex lg:hidden  h-full w-full  rounded-[20px]  ' src={Medium} alt="" />
              </div>
            </div>
            <div className='w-full grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-4 lg:gap-6 mt-5 mb-8 text-[#D4D3D9]'>
              <div className='rounded-xl h-[118px] bg-[#3C3B5E] p-5 flex flex-col ' >
                <p className='font-dm text-[18px] font-[500]'>Feels Like </p>
                <p className='font-dm text-[26px] text-[32px] font-[300]'>18°</p>
              </div>
              <div className='rounded-xl h-[118px] bg-[#3C3B5E] p-5 flex flex-col ' >
                <p className='font-dm text-[18px] font-[500]'>Humadity </p>
                <p className='font-dm text-[26px] text-[32px] font-[300]'>46%</p>
              </div>
              <div className='rounded-xl h-[118px] bg-[#3C3B5E] p-5 flex flex-col ' >
                <p className='font-dm text-[18px] font-[500]'>Wind</p>
                <p className='font-dm text-[26px] text-[32px] font-[300]'>14 Km/h</p>
              </div>
              <div className='rounded-xl h-[118px] bg-[#3C3B5E] p-5 flex flex-col ' >
                <p className='font-dm text-[18px] font-[500]'>Precipitation </p>
                <p className='font-dm text-[26px] text-[32px] font-[300]'>0 mm</p>
              </div>

            </div>
            <p className='font-dm text-[20px] mb-[20px] font-[600] text-white'>Daily forecast</p>
            <div className='w-full grid grid-cols-3 md:grid-cols-7 gap-4'>
              <div className=' rounded-xl h-[165px] bg-[#3C3B5E] flex flex-col justify-between items-center px-[10px] py-[16px] text-white' >
                <p>Tue</p>
                <img className=' h-[60px] w-[60px]' src={Rain} alt="" />
                <div className='flex flex-row justify-between w-full'>
                  <p>20°</p>
                  <p>14°</p>
                </div>
              </div>
              <div className=' rounded-xl h-[165px] bg-[#3C3B5E] flex flex-col justify-between items-center px-[10px] py-[16px] text-white' >
                <p>Wed</p>
                <img className=' h-[60px] w-[60px]' src={Drizzle} alt="" />
                <div className='flex flex-row justify-between w-full'>
                  <p>21°</p>
                  <p>15°</p>
                </div>
              </div>
              <div className=' rounded-xl h-[165px] bg-[#3C3B5E] flex flex-col justify-between items-center px-[10px] py-[16px] text-white' >
                <p>Thu</p>
                <img className=' h-[60px] w-[60px]' src={Sunny} alt="" />
                <div className='flex flex-row justify-between w-full'>
                  <p>24°</p>
                  <p>14°</p>
                </div>
              </div>
              <div className=' rounded-xl h-[165px] bg-[#3C3B5E] flex flex-col justify-between items-center px-[10px] py-[16px] text-white' >
                <p>Fri</p>
                <img className=' h-[60px] w-[60px]' src={Cloudy} alt="" />
                <div className='flex flex-row justify-between w-full'>
                  <p>25°</p>
                  <p>13°</p>
                </div>
              </div>
              <div className=' rounded-xl h-[165px] bg-[#3C3B5E] flex flex-col justify-between items-center px-[10px] py-[16px] text-white' >
                <p>Sat</p>
                <img className=' h-[60px] w-[60px]' src={Thunder} alt="" />
                <div className='flex flex-row justify-between w-full'>
                  <p>21°</p>
                  <p>15°</p>
                </div>
              </div>
              <div className=' rounded-xl h-[165px] bg-[#3C3B5E] flex flex-col justify-between items-center px-[10px] py-[16px] text-white' >
                <p>Sun</p>
                <img className=' h-[60px] w-[60px]' src={Snow} alt="" />
                <div className='flex flex-row justify-between w-full'>
                  <p>25°</p>
                  <p>16°</p>
                </div>
              </div>
              <div className=' rounded-xl h-[165px] bg-[#3C3B5E] flex flex-col justify-between items-center px-[10px] py-[16px] text-white' >
                <p>Mon</p>
                <img className=' h-[60px] w-[60px]' src={Fog} alt="" />
                <div className='flex flex-row justify-between w-full'>
                  <p>24°</p>
                  <p>15°</p>
                </div>
              </div>

            </div>
          </div>
          <div className='w-full lg:w-[384px] min-h-[693px] bg-[#262540] p-6 rounded-[20px] flex flex-col gap-4 mt-8 mb-20 lg:mb-0 lg:mt-0 px-4'>
            <div className='flex justify-between'>
              <p className='font-[600] text-[20px] font-dm text-[#FFFFFF]'>Hourly forecast</p>
              <div className='h-[37px] w-[120px] bg-[#3C3B5E] rounded-[8px] flex justify-between items-center px-4 cursor-pointer'>
                <p className='font-[500] text-[16px] font-dm text-[#FFFFFF]'>Tuesday</p>
                <FaChevronDown className='text-white' />
              </div>
            </div>

            <div className='bg-[#302F4A] rounded-[8px] h-[60px] w-full flex flex-row justify-between items-center p-2.5 text-white'>
              <div className='flex flex-row g-[8px] items-center g-[8px]'>
                <img className="h-[40px] w-[40px]" src={Cloudy} alt="" />
                <p className='font-[500] text-[20px] font-dm'>3 PM</p>
              </div>
              <p>20°</p>
            </div>
            <div className='bg-[#302F4A] rounded-[8px] h-[60px] w-full flex flex-row justify-between items-center p-2.5 text-white'>
              <div className='flex flex-row g-[8px] items-center g-[8px]'>
                <img className="h-[40px] w-[40px]" src={Sunny} alt="" />
                <p className='font-[500] text-[20px] font-dm'>4 PM</p>
              </div>
              <p>20°</p>
            </div>
            <div className='bg-[#302F4A] rounded-[8px] h-[60px] w-full flex flex-row justify-between items-center p-2.5 text-white'>
              <div className='flex flex-row g-[8px] items-center g-[8px]'>
                <img className="h-[40px] w-[40px]" src={Over} alt="" />
                <p className='font-[500] text-[20px] font-dm'>5 PM</p>
              </div>
              <p>20°</p>
            </div>
            <div className='bg-[#302F4A] rounded-[8px] h-[60px] w-full flex flex-row justify-between items-center p-2.5 text-white'>
              <div className='flex flex-row g-[8px] items-center g-[8px]'>
                <img className="h-[40px] w-[40px]" src={Snow} alt="" />
                <p className='font-[500] text-[20px] font-dm'>6 PM</p>
              </div>
              <p>19°</p>
            </div>
            <div className='bg-[#302F4A] rounded-[8px] h-[60px] w-full flex flex-row justify-between items-center p-2.5 text-white'>
              <div className='flex flex-row g-[8px] items-center g-[8px]'>
                <img className="h-[40px] w-[40px]" src={Fog} alt="" />
                <p className='font-[500] text-[20px] font-dm'>7 PM</p>
              </div>
              <p>18°</p>
            </div>
            <div className='bg-[#302F4A] rounded-[8px] h-[60px] w-full flex flex-row justify-between items-center p-2.5 text-white'>
              <div className='flex flex-row g-[8px] items-center g-[8px]'>
                <img className="h-[40px] w-[40px]" src={Snow} alt="" />
                <p className='font-[500] text-[20px] font-dm'>8 PM</p>
              </div>
              <p>18°</p>
            </div>
            <div className='bg-[#302F4A] rounded-[8px] h-[60px] w-full flex flex-row justify-between items-center p-2.5 text-white'>
              <div className='flex flex-row g-[8px] items-center g-[8px]'>
                <img className="h-[40px] w-[40px]" src={Over} alt="" />
                <p className='font-[500] text-[20px] font-dm'>9 PM</p>
              </div>
              <p>17°</p>
            </div>
            <div className='bg-[#302F4A] rounded-[8px] h-[60px] w-full flex flex-row justify-between items-center p-2.5 text-white'>
              <div className='flex flex-row g-[8px] items-center g-[8px]'>
                <img className="h-[40px] w-[40px]" src={Over} alt="" />
                <p className='font-[500] text-[20px] font-dm'>10 PM</p>
              </div>
              <p>17°</p>
            </div>

          </div>
        </main>
      </div>
    </div>
  )
}