import React from 'react'
import Container from '../components/Container'
import { GoDotFill } from 'react-icons/go'

const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      name: "John Doe",
      role: "Developer",
      text: "Culpa non ex tempor qui nulla laborum. Laboris culpa ea incididunt dolore ipsum tempor duis do ullamco eiusmod officia magna ad id.",
    },
    {
      id: 2,
      name: "Jane Smith",
      role: "Designer",
      text: "Culpa non ex tempor qui nulla laborum. Laboris culpa ea incididunt dolore ipsum tempor duis do ullamco eiusmod officia magna ad id.",
    },
    {
      id: 3,
      name: "Alex Johnson",
      role: "Manager",
      text: "Culpa non ex tempor qui nulla laborum. Laboris culpa ea incididunt dolore ipsum tempor duis do ullamco eiusmod officia magna ad id.",
    }
  ];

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
              Testimonials
            </h1>
          </div>
          <div className=" flex flex-col gap-y-10 mt-5">
            <h1 className=" font-Darker font-extrabold text-[65px] max-w-[650px] leading-[110%] text-white tracking-wide">
              What our users say
            </h1>
            <p className="max-w-[350px] tex-[28px] font-medium font-Darker text-white">
              Read feedback from our satisfied users around the world.
            </p>
          </div>
        </Container>
      </div>

      {/* Testimonials Grid */}
      <Container className="mt-[100px] mb-[100px]">
        <div className=" flex gap-[30px] flex-wrap justify-center">
          {reviews.map((review) => (
            <div key={review.id} className=" bg-white px-10 py-[50px] rounded-[20px] shadow-md w-[350px]">
              <p className=" text-gray-400 font-Darker text-[18px] italic">
                "{review.text}"
              </p>
              <div className="mt-5">
                <h1 className=" text-[22px] font-Darker font-semibold text-black">
                  {review.name}
                </h1>
                <p className=" text-red text-sm font-Roboto">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>

      {/* Video Testimonials */}
      <Container className="mt-[100px]">
        <div className="text-center mb-[60px]">
          <h1 className="font-Darker font-extrabold text-[45px] text-black">
            Video Stories
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px]">
          <div className="bg-gray-100 h-[300px] rounded-[20px] flex items-center justify-center text-gray-400 font-Darker">
            Video Player Placeholder
          </div>
          <div className="bg-gray-100 h-[300px] rounded-[20px] flex items-center justify-center text-gray-400 font-Darker">
            Video Player Placeholder
          </div>
        </div>
      </Container>

      {/* Client Logos Grid */}
      <Container className="mt-[100px]">
        <div className="text-center mb-[60px]">
          <h1 className="font-Darker font-extrabold text-[35px] text-black">
            Trusted by Companies Worldwide
          </h1>
        </div>
        <div className="flex flex-wrap justify-center gap-[50px] opacity-50">
          <div className="w-[120px] h-[50px] bg-gray-300 rounded-[5px]"></div>
          <div className="w-[120px] h-[50px] bg-gray-300 rounded-[5px]"></div>
          <div className="w-[120px] h-[50px] bg-gray-300 rounded-[5px]"></div>
          <div className="w-[120px] h-[50px] bg-gray-300 rounded-[5px]"></div>
        </div>
      </Container>

      {/* Case Studies */}
      <Container className="mt-[100px]">
        <div className="text-center mb-[60px]">
          <h1 className="font-Darker font-extrabold text-[45px] text-black">
            Success Stories
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px]">
          <div className="bg-white p-6 rounded-[15px] shadow-sm border border-gray-100">
            <h3 className="font-Darker font-semibold text-[22px] mb-2">Company X grew 200%</h3>
            <p className="text-gray-400 font-Darker">Using our tools, Company X was able to streamline their workflow and double their output.</p>
            <button className="mt-3 text-red font-medium hover:underline">Read Case Study →</button>
          </div>
          <div className="bg-white p-6 rounded-[15px] shadow-sm border border-gray-100">
            <h3 className="font-Darker font-semibold text-[22px] mb-2">How App Y saved 500 hours</h3>
            <p className="text-gray-400 font-Darker">By automating tasks with our platform, App Y saved valuable time for their team.</p>
            <button className="mt-3 text-red font-medium hover:underline">Read Case Study →</button>
          </div>
        </div>
      </Container>

      {/* Submit Review Form */}
      <Container className="mt-[100px]">
        <div className="text-center mb-[60px]">
          <h1 className="font-Darker font-extrabold text-[45px] text-black">
            Share Your Experience
          </h1>
        </div>
        <div className="max-w-[600px] mx-auto bg-white p-8 rounded-[20px] shadow-md border border-gray-100">
          <div className="flex flex-col gap-4">
            <input type="text" placeholder="Your Name" className="border border-gray-200 rounded-full px-5 py-3 font-Darker focus:outline-none focus:border-red" />
            <textarea placeholder="Your Review" rows="4" className="border border-gray-200 rounded-[20px] px-5 py-3 font-Darker focus:outline-none focus:border-red"></textarea>
            <button className="text-white py-[12px] px-[30px] rounded-full font-bold bg-gradient-to-l from-[#FFA979] to-[#FF6231] self-center mt-2">
              Submit Review
            </button>
          </div>
        </div>
      </Container>

      {/* CTA Section */}
      <Container className="mt-[100px] mb-[100px]">
        <div className="bg-[#1A1A1A] rounded-[20px] py-[60px] px-[40px] text-white text-center flex flex-col items-center gap-5">
          <h1 className="font-Darker font-extrabold text-[35px]">Be our next success story</h1>
          <button className="text-white py-[16px] px-[35px] rounded-full font-bold bg-gradient-to-l from-[#FFA979] to-[#FF6231]">
            Get Started
          </button>
        </div>
      </Container>
    </div>
  )
}

export default Testimonials
