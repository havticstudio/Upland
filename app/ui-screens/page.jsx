import React from 'react'
import Container from '../components/Container'
import { GoDotFill } from 'react-icons/go'

const UIScreens = () => {
  return (
    <div>
      <div className="bg-[url('/Homebanner.png')] bg-no-repeat bg-top bg-contain h-dvh ">
        <Container className={`pt-[256px]`}>
          <div className=" flex items-center gap-[15px]">
            <div className=" text-red flex gap-[2px]">
              <GoDotFill className=" text-[12px]" />
              <GoDotFill className=" text-[12px]" />
            </div>{" "}
            <h1 className=" uppercase text-red text-[12px] font-Roboto font-medium tracking-wide">
              UI Screens
            </h1>
          </div>
          <div className=" flex flex-col gap-y-10 mt-5">
            <h1 className=" font-Darker font-extrabold text-[65px] max-w-[650px] leading-[110%] text-white tracking-wide">
              Beautiful and intuitive interface
            </h1>
            <p className="max-w-[350px] tex-[28px] font-medium font-Darker text-white">
              Explore our app's clean and modern user interface screens.
            </p>
          </div>
        </Container>
      </div>

      {/* Screens Section */}
      <Container className="mt-[100px] mb-[100px]">
        <div className="flex flex-wrap justify-center gap-[50px]">
          <div className="w-[300px]">
            <img src="/phone.svg" alt="Screen 1" className="w-full" />
            <h2 className="mt-5 text-center font-Darker font-semibold text-[22px]">Home Screen</h2>
          </div>
          <div className="w-[300px]">
            <img src="/phone.svg" alt="Screen 2" className="w-full" />
            <h2 className="mt-5 text-center font-Darker font-semibold text-[22px]">Profile Screen</h2>
          </div>
          <div className="w-[300px]">
            <img src="/phone.svg" alt="Screen 3" className="w-full" />
            <h2 className="mt-5 text-center font-Darker font-semibold text-[22px]">Settings Screen</h2>
          </div>
        </div>
      </Container>

      {/* Dark Mode Preview */}
      <div className="bg-[#1A1A1A] py-[100px] text-white">
        <Container>
          <div className="text-center mb-[60px]">
            <h1 className="font-Darker font-extrabold text-[45px]">
              Stunning Dark Mode
            </h1>
            <p className="text-gray-400 font-Darker mt-2">
              Easy on the eyes, beautiful to look at.
            </p>
          </div>
          <div className="flex justify-center">
            <img src="/phone.svg" alt="Dark Mode Screen" className="w-[300px] border-4 border-gray-800 rounded-[30px]" />
          </div>
        </Container>
      </div>

      {/* Interactive Features */}
      <Container className="mt-[100px]">
        <div className="text-center mb-[60px]">
          <h1 className="font-Darker font-extrabold text-[45px] text-black">
            Key Interactions
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[50px]">
          <div className="flex gap-5">
            <div className="w-[50px] h-[50px] bg-red/10 rounded-full flex items-center justify-center text-red font-bold flex-shrink-0">✓</div>
            <div>
              <h3 className="font-Darker font-semibold text-[22px]">Smooth Gestures</h3>
              <p className="text-gray-400 font-Darker">Swipe and tap interactions are optimized for mobile feel.</p>
            </div>
          </div>
          <div className="flex gap-5">
            <div className="w-[50px] h-[50px] bg-red/10 rounded-full flex items-center justify-center text-red font-bold flex-shrink-0">✓</div>
            <div>
              <h3 className="font-Darker font-semibold text-[22px]">Quick Actions</h3>
              <p className="text-gray-400 font-Darker">Access important features with a single tap.</p>
            </div>
          </div>
        </div>
      </Container>

      {/* Design System */}
      <Container className="mt-[100px]">
        <div className="text-center mb-[60px]">
          <h1 className="font-Darker font-extrabold text-[45px] text-black">
            Design System
          </h1>
        </div>
        <div className="flex justify-center gap-[20px] flex-wrap">
          <div className="text-center">
            <div className="w-[80px] h-[80px] bg-[#FF6231] rounded-full"></div>
            <p className="mt-2 font-Darker font-medium">Primary</p>
            <p className="text-gray-400 text-sm">#FF6231</p>
          </div>
          <div className="text-center">
            <div className="w-[80px] h-[80px] bg-[#FFA979] rounded-full"></div>
            <p className="mt-2 font-Darker font-medium">Secondary</p>
            <p className="text-gray-400 text-sm">#FFA979</p>
          </div>
          <div className="text-center">
            <div className="w-[80px] h-[80px] bg-[#1A1A1A] rounded-full"></div>
            <p className="mt-2 font-Darker font-medium">Dark</p>
            <p className="text-gray-400 text-sm">#1A1A1A</p>
          </div>
        </div>
      </Container>

      {/* User Flow Diagram */}
      <Container className="mt-[100px]">
        <div className="text-center mb-[60px]">
          <h1 className="font-Darker font-extrabold text-[45px] text-black">
            User Flow
          </h1>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-center gap-[20px]">
          <div className="bg-white p-5 rounded-[10px] border border-gray-100 font-semibold font-Darker">Splash Screen</div>
          <div className="text-gray-400">→</div>
          <div className="bg-white p-5 rounded-[10px] border border-gray-100 font-semibold font-Darker">Onboarding</div>
          <div className="text-gray-400">→</div>
          <div className="bg-white p-5 rounded-[10px] border border-gray-100 font-semibold font-Darker">Dashboard</div>
        </div>
      </Container>

      {/* CTA Section */}
      <Container className="mt-[100px] mb-[100px]">
        <div className="bg-[#FF6231] rounded-[20px] py-[60px] px-[40px] text-white text-center flex flex-col items-center gap-5">
          <h1 className="font-Darker font-extrabold text-[35px]">Experience the design yourself</h1>
          <button className="bg-black text-white py-[16px] px-[35px] rounded-full font-bold hover:bg-gray-900 transition-colors">
            Download App
          </button>
        </div>
      </Container>
    </div>
  )
}

export default UIScreens
