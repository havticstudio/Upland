import React from 'react'
import Container from '../components/Container'
import { GoDotFill } from 'react-icons/go'

const Download = () => {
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
              download app
            </h1>
          </div>
          <div className=" flex flex-col gap-y-10 mt-5">
            <h1 className=" font-Darker font-extrabold text-[65px] max-w-[650px] leading-[110%] text-white tracking-wide">
              Get the app on your device
            </h1>
            <p className="max-w-[350px] tex-[28px] font-medium font-Darker text-white">
              Available on iOS and Android. Download now to get started.
            </p>
            <div className="flex gap-5">
              <button className="text-white py-[16px] px-[35px] rounded-full font-bold bg-gradient-to-l from-[#FFA979] to-[#FF6231]">
                App Store
              </button>
              <button className="text-white py-[16px] px-[35px] rounded-full font-bold bg-gradient-to-l from-[#FFA979] to-[#FF6231]">
                Play Store
              </button>
            </div>
          </div>
        </Container>
      </div>

      {/* App Features Summary */}
      <Container className="mt-[100px]">
        <div className="text-center mb-[60px]">
          <h1 className="font-Darker font-extrabold text-[45px] text-black">
            Why Download?
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px]">
          <div className="bg-white p-6 rounded-[15px] shadow-sm border border-gray-100">
            <h3 className="font-Darker font-semibold text-[20px] mb-2">Fast Performance</h3>
            <p className="text-gray-400 font-Darker">Optimized for speed and smooth user experience.</p>
          </div>
          <div className="bg-white p-6 rounded-[15px] shadow-sm border border-gray-100">
            <h3 className="font-Darker font-semibold text-[20px] mb-2">Secure Data</h3>
            <p className="text-gray-400 font-Darker">Your data is encrypted and safe with us.</p>
          </div>
          <div className="bg-white p-6 rounded-[15px] shadow-sm border border-gray-100">
            <h3 className="font-Darker font-semibold text-[20px] mb-2">Offline Mode</h3>
            <p className="text-gray-400 font-Darker">Use core features even without internet.</p>
          </div>
        </div>
      </Container>

      {/* How to Install Guide */}
      <Container className="mt-[100px]">
        <div className="text-center mb-[60px]">
          <h1 className="font-Darker font-extrabold text-[45px] text-black">
            How to Install
          </h1>
        </div>
        <div className="flex flex-col md:flex-row gap-[50px] justify-center">
          <div className="flex gap-5 items-start">
            <div className="w-[40px] h-[40px] bg-red text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
            <div>
              <h3 className="font-Darker font-semibold text-[20px]">Search</h3>
              <p className="text-gray-400 font-Darker">Search for 'Upland' in your store.</p>
            </div>
          </div>
          <div className="flex gap-5 items-start">
            <div className="w-[40px] h-[40px] bg-red text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
            <div>
              <h3 className="font-Darker font-semibold text-[20px]">Download</h3>
              <p className="text-gray-400 font-Darker">Tap install and wait for download.</p>
            </div>
          </div>
          <div className="flex gap-5 items-start">
            <div className="w-[40px] h-[40px] bg-red text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
            <div>
              <h3 className="font-Darker font-semibold text-[20px]">Open</h3>
              <p className="text-gray-400 font-Darker">Open the app and sign up.</p>
            </div>
          </div>
        </div>
      </Container>

      {/* System Requirements */}
      <Container className="mt-[100px]">
        <div className="text-center mb-[60px]">
          <h1 className="font-Darker font-extrabold text-[45px] text-black">
            System Requirements
          </h1>
        </div>
        <div className="max-w-[600px] mx-auto bg-white p-6 rounded-[15px] shadow-sm border border-gray-100">
          <div className="flex justify-between border-b border-gray-100 py-3">
            <span className="font-semibold font-Darker">iOS</span>
            <span className="text-gray-400 font-Darker">iOS 13.0 or later</span>
          </div>
          <div className="flex justify-between border-b border-gray-100 py-3">
            <span className="font-semibold font-Darker">Android</span>
            <span className="text-gray-400 font-Darker">Android 8.0 or later</span>
          </div>
          <div className="flex justify-between py-3">
            <span className="font-semibold font-Darker">Size</span>
            <span className="text-gray-400 font-Darker">~50 MB</span>
          </div>
        </div>
      </Container>

      {/* User Reviews Preview */}
      <Container className="mt-[100px]">
        <div className="text-center mb-[60px]">
          <h1 className="font-Darker font-extrabold text-[45px] text-black">
            What Users Say
          </h1>
        </div>
        <div className="flex gap-[30px] flex-wrap justify-center">
          <div className="bg-white p-6 rounded-[15px] shadow-sm border border-gray-100 w-[300px]">
            <p className="text-gray-400 font-Darker italic">"Great app, helps me a lot!"</p>
            <h4 className="mt-3 font-semibold font-Darker">User A.</h4>
          </div>
          <div className="bg-white p-6 rounded-[15px] shadow-sm border border-gray-100 w-[300px]">
            <p className="text-gray-400 font-Darker italic">"Very intuitive design."</p>
            <h4 className="mt-3 font-semibold font-Darker">User B.</h4>
          </div>
        </div>
      </Container>

      {/* FAQ Preview */}
      <Container className="mt-[100px]">
        <div className="text-center mb-[60px]">
          <h1 className="font-Darker font-extrabold text-[45px] text-black">
            Quick FAQ
          </h1>
        </div>
        <div className="max-w-[800px] mx-auto flex flex-col gap-3">
          <div className="bg-white p-4 rounded-[10px] border border-gray-100">
            <h3 className="font-semibold font-Darker">Is it free?</h3>
            <p className="text-gray-400 font-Darker text-sm">Yes, with in-app purchases.</p>
          </div>
          <div className="bg-white p-4 rounded-[10px] border border-gray-100">
            <h3 className="font-semibold font-Darker">Can I use it offline?</h3>
            <p className="text-gray-400 font-Darker text-sm">Yes, core features work offline.</p>
          </div>
        </div>
      </Container>

      {/* CTA Section */}
      <Container className="mt-[100px] mb-[100px]">
        <div className="bg-[#1A1A1A] rounded-[20px] py-[60px] px-[40px] text-white text-center flex flex-col items-center gap-5">
          <h1 className="font-Darker font-extrabold text-[35px]">Don't wait, download now!</h1>
          <button className="text-white py-[16px] px-[35px] rounded-full font-bold bg-gradient-to-l from-[#FFA979] to-[#FF6231]">
            Download Now
          </button>
        </div>
      </Container>
    </div>
  )
}

export default Download
