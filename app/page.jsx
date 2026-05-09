import React from "react";
import Container from "./components/Container";
import { GoDotFill } from "react-icons/go";
import { FaRegCheckCircle } from "react-icons/fa";

const Home = () => {
  return (
    <div>
      <div className="bg-[url('/Homebanner.png')] bg-no-repeat bg-top bg-contain h-dvh ">
        <Container className={`pt-[256px]`}>
          <div>
            {/* images */}
            <div className=" absolute top-0 left-[45%]">
              <img src="/BannerComponent.png" alt="" />
              <img
                className=" absolute animate-bounce top-[250px] left-[230px]"
                src="/HeartComponent.svg"
                alt="Heart Icon Not Found"
              />
              <img
                className=" absolute animate-bounce top-[340px] left-[170px]"
                src="/RocketComponent.svg"
                alt="Rocket Icon Not Found"
              />
              <img
                className=" absolute animate-bounce top-[340px] left-[650px]"
                src="/LikeComponent.svg"
                alt="Like Icon Not Found"
              />
              <img
                className=" absolute animate- top-[270px] left-[760px]"
                src="/MessageComponet.svg"
                alt="Message Icon Not Found"
              />
              <img
                className=" absolute animate- top-[470px] left-[720px]"
                src="/TiwtterComponent.svg"
                alt="Tiwtter Icon Not Found"
              />
              <img
                className=" absolute animate- top-[590px] left-[720px]"
                src="/EmailComponent.svg"
                alt="Tiwtter Icon Not Found"
              />
              <img
                className=" absolute animate- top-[590px] left-[720px]"
                src="/TreeComponentLeft.svg"
                alt="Tiwtter Icon Not Found"
              />
            </div>
            <div className=" relative z-50">
              <div className=" flex items-center gap-[15px]">
                <div className=" text-red flex gap-[2px]">
                  <GoDotFill className=" text-[12px]" />
                  <GoDotFill className=" text-[12px]" />
                </div>{" "}
                <h1 className=" uppercase text-red text-[12px] font-Roboto font-medium tracking-wide">
                  trendy application
                </h1>
              </div>
              <div className=" flex flex-col gap-y-10">
                <h1 className=" font-Darker font-extrabold text-[65px] max-w-[650px] leading-[110%] text-white tracking-wide">
                  work faster with powerful tools
                </h1>
                <p className="max-w-[350px] tex-[28px] font-medium font-Darker text-white">
                  Laboris culpa ea incididunt dolore ipsum tempor duis do
                  ullamco eiusmod officia magna ad id.
                </p>
              </div>
              <button className=" mt-[50px] text-white py-[16px] px-[35px] rounded-full font-bold bg-gradient-to-l from-[#FFA979] to-[#FF6231] ">
                Learn more
              </button>
            </div>
          </div>
        </Container>
      </div>
      <Container>
        <div>
          <div></div>
          <div className=" flex gap-[30px]">
            <div className=" px-10 py-[50px] rounded-[20px] shadow-md">
              <img src="/Card01.svg" alt="" />
              <h1 className=" mt-[36px] text-[28px] font-Darker font-semibold text-black">
                Development courses
              </h1>
              <p className=" text-gray-400 max-w-[280px] mt-3">
                Culpa non ex tempor qui nulla laborum. Laboris culpa ea
                incididunt dolore ipsum tempor duis do ullamco eiusmod officia
                magna ad id.
              </p>
            </div>

            <div className=" px-10 py-[50px] rounded-[20px] shadow-md">
              <img src="/Card02.svg" alt="" />
              <h1 className=" mt-[36px] text-[28px] font-Darker font-semibold text-black">
                Development courses
              </h1>
              <p className=" text-gray-400 max-w-[280px] mt-3">
                Culpa non ex tempor qui nulla laborum. Laboris culpa ea
                incididunt dolore ipsum tempor duis do ullamco eiusmod officia
                magna ad id.
              </p>
            </div>

            <div className=" px-10 py-[50px] rounded-[20px] shadow-md">
              <img src="/Card03.svg" alt="" />
              <h1 className=" mt-[36px] text-[28px] font-Darker font-semibold text-black">
                Development courses
              </h1>
              <p className=" text-gray-400 max-w-[280px] mt-3">
                Culpa non ex tempor qui nulla laborum. Laboris culpa ea
                incididunt dolore ipsum tempor duis do ullamco eiusmod officia
                magna ad id.
              </p>
            </div>
          </div>
        </div>
        {/* next section */}
        <div className="mt-[160px] flex gap-[60px]">
          <img src="/PopularLikeImg.svg" alt="" />
          <div>
            <div className=" relative">
              <div className=" text-red flex gap-[2px]">
                <GoDotFill className=" text-[12px]" />
                <GoDotFill className=" text-[12px]" />
              </div>{" "}
              <img className=" mt-1" src="/Text01.svg" alt="" />
              <h1 className=" text-[50px] font-semibold font-Darker absolute top-5 left-0 w-[420px] leading-[120%]">
                The most popular application 2021
              </h1>
              <p className=" text-gray-400 text-[28px] font-medium font-Darker max-w-[508px] mt-20">
                Culpa non ex tempor qui nulla laborum. Laboris culpa ea
                incididunt dolore ipsum.
              </p>
              {/* list */}
              <div className=" mt-[30px] flex flex-col gap-y-[21px]">
                <div className=" flex gap-5">
                  <FaRegCheckCircle  className=" text-red text-[20px] " />
                  <p className=" text-gray-400 text-[16px] font-medium font-Darker max-w-[417px]">Elit mollit aliqua quis ad sint nulla Lorem commodo reprehenderit.</p>
                </div>

                <div className=" flex gap-5">
                  <FaRegCheckCircle  className=" text-red text-[20px] " />
                  <p className=" text-gray-400 text-[16px] font-medium font-Darker max-w-[417px]">Tempor consectetur aliqua aute veniam occaecat eu do esse adipisicing ut. </p>
                </div>

                <div className=" flex gap-5">
                  <FaRegCheckCircle  className=" text-red text-[20px] " />
                  <p className=" text-gray-400 text-[16px] font-medium font-Darker max-w-[417px]">Culpa non ex tempor qui nulla laborum. Laboris culpa ea incididunt dolore ipsum tempor duis do ullamco eiusmod officia magna ad id.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Stats Section */}
      <Container className="mt-[100px] mb-[100px]">
        <div className="bg-[#FF6231] rounded-[20px] py-[60px] px-[40px] text-white flex justify-around items-center flex-wrap gap-10">
          <div className="text-center">
            <h1 className="font-Darker font-extrabold text-[50px]">10M+</h1>
            <p className="font-Roboto text-[14px] uppercase tracking-wide">Downloads</p>
          </div>
          <div className="text-center">
            <h1 className="font-Darker font-extrabold text-[50px]">4.8</h1>
            <p className="font-Roboto text-[14px] uppercase tracking-wide">Rating on App Store</p>
          </div>
          <div className="text-center">
            <h1 className="font-Darker font-extrabold text-[50px]">200k+</h1>
            <p className="font-Roboto text-[14px] uppercase tracking-wide">Active Users</p>
          </div>
        </div>
      </Container>

      {/* How it Works */}
      <Container className="mt-[100px]">
        <div className="text-center mb-[60px]">
          <div className="flex justify-center items-center gap-[10px]">
            <div className="text-red flex gap-[2px]">
              <GoDotFill className="text-[12px]" />
              <GoDotFill className="text-[12px]" />
            </div>
            <h1 className="uppercase text-red text-[12px] font-Roboto font-medium tracking-wide">
              Process
            </h1>
          </div>
          <h1 className="font-Darker font-extrabold text-[45px] text-black mt-2">
            How it works in 3 steps
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px]">
          <div className="text-center flex flex-col items-center">
            <div className="w-[80px] h-[80px] bg-red/10 rounded-full flex items-center justify-center text-red font-bold text-[24px] mb-5">01</div>
            <h3 className="font-Darker font-semibold text-[22px] mb-2">Download App</h3>
            <p className="text-gray-400 font-Darker max-w-[250px]">Get the app from App Store or Play Store.</p>
          </div>
          <div className="text-center flex flex-col items-center">
            <div className="w-[80px] h-[80px] bg-red/10 rounded-full flex items-center justify-center text-red font-bold text-[24px] mb-5">02</div>
            <h3 className="font-Darker font-semibold text-[22px] mb-2">Create Account</h3>
            <p className="text-gray-400 font-Darker max-w-[250px]">Sign up with your email or social accounts.</p>
          </div>
          <div className="text-center flex flex-col items-center">
            <div className="w-[80px] h-[80px] bg-red/10 rounded-full flex items-center justify-center text-red font-bold text-[24px] mb-5">03</div>
            <h3 className="font-Darker font-semibold text-[22px] mb-2">Enjoy Features</h3>
            <p className="text-gray-400 font-Darker max-w-[250px]">Start using the powerful tools.</p>
          </div>
        </div>
      </Container>

      {/* Testimonials Preview */}
      <Container className="mt-[100px]">
        <div className="text-center mb-[60px]">
          <div className="flex justify-center items-center gap-[10px]">
            <div className="text-red flex gap-[2px]">
              <GoDotFill className="text-[12px]" />
              <GoDotFill className="text-[12px]" />
            </div>
            <h1 className="uppercase text-red text-[12px] font-Roboto font-medium tracking-wide">
              Feedback
            </h1>
          </div>
          <h1 className="font-Darker font-extrabold text-[45px] text-black mt-2">
            What our users say
          </h1>
        </div>
        <div className="flex gap-[30px] flex-wrap justify-center">
          <div className="bg-white px-10 py-[40px] rounded-[20px] shadow-md w-[350px]">
            <p className="text-gray-400 font-Darker text-[16px] italic">"Laboris culpa ea incididunt dolore ipsum tempor duis do ullamco."</p>
            <div className="mt-5 flex items-center gap-3">
              <div className="w-[50px] h-[50px] bg-gray-200 rounded-full"></div>
              <div>
                <h1 className="text-[18px] font-Darker font-semibold text-black">John Doe</h1>
                <p className="text-red text-sm font-Roboto">Developer</p>
              </div>
            </div>
          </div>
          <div className="bg-white px-10 py-[40px] rounded-[20px] shadow-md w-[350px]">
            <p className="text-gray-400 font-Darker text-[16px] italic">"Laboris culpa ea incididunt dolore ipsum tempor duis do ullamco."</p>
            <div className="mt-5 flex items-center gap-3">
              <div className="w-[50px] h-[50px] bg-gray-200 rounded-full"></div>
              <div>
                <h1 className="text-[18px] font-Darker font-semibold text-black">Jane Smith</h1>
                <p className="text-red text-sm font-Roboto">Designer</p>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* CTA Section */}
      <Container className="mt-[100px] mb-[100px]">
        <div className="bg-[#1A1A1A] rounded-[20px] py-[80px] px-[40px] text-white text-center flex flex-col items-center gap-5">
          <h1 className="font-Darker font-extrabold text-[45px] max-w-[600px] leading-[110%]">
            Ready to boost your productivity?
          </h1>
          <p className="text-gray-400 font-Darker text-[18px] max-w-[400px]">
            Download the app now and get started with a free trial.
          </p>
          <button className="mt-5 text-white py-[16px] px-[35px] rounded-full font-bold bg-gradient-to-l from-[#FFA979] to-[#FF6231]">
            Get Started Now
          </button>
        </div>
      </Container>
    </div>
  );
};

export default Home;
