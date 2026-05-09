import React from 'react'
import Container from '../components/Container'
import { GoDotFill } from 'react-icons/go'

const FAQ = () => {
  const faqs = [
    {
      id: 1,
      question: "How do I download the app?",
      answer: "You can download the app from the App Store or Play Store. Links are available on the Download page.",
    },
    {
      id: 2,
      question: "Is there a free trial?",
      answer: "Yes, we offer a 14-day free trial for all new users. No credit card required.",
    },
    {
      id: 3,
      question: "How can I contact support?",
      answer: "You can reach our support team at +1 742 65 84 122 or via email at support@example.com.",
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
              FAQ
            </h1>
          </div>
          <div className=" flex flex-col gap-y-10 mt-5">
            <h1 className=" font-Darker font-extrabold text-[65px] max-w-[650px] leading-[110%] text-white tracking-wide">
              Frequently Asked Questions
            </h1>
            <p className="max-w-[350px] tex-[28px] font-medium font-Darker text-white">
              Find answers to common questions about our application.
            </p>
          </div>
        </Container>
      </div>

      {/* FAQ List */}
      <Container className="mt-[100px] mb-[100px]">
        <div className="max-w-[800px] mx-auto flex flex-col gap-5">
          {faqs.map((faq) => (
            <div key={faq.id} className="bg-white p-6 rounded-[15px] shadow-sm border border-gray-100">
              <h2 className="text-[22px] font-Darker font-semibold text-black">
                {faq.question}
              </h2>
              <p className="text-gray-400 mt-2 font-Darker text-[16px]">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </Container>

      {/* Search Section */}
      <Container className="mt-[50px]">
        <div className="max-w-[800px] mx-auto bg-white p-6 rounded-[15px] shadow-sm border border-gray-100 flex gap-3">
          <input type="text" placeholder="Search for questions..." className="flex-1 px-4 py-2 focus:outline-none font-Darker" />
          <button className="bg-red text-white px-5 py-2 rounded-full font-medium font-Roboto">Search</button>
        </div>
      </Container>

      {/* Category Selection */}
      <Container className="mt-[50px]">
        <div className="flex justify-center gap-3 flex-wrap">
          <button className="bg-red text-white px-5 py-2 rounded-full font-medium font-Roboto">General</button>
          <button className="bg-white text-gray-400 border border-gray-200 px-5 py-2 rounded-full font-medium font-Roboto hover:border-red hover:text-red">Account</button>
          <button className="bg-white text-gray-400 border border-gray-200 px-5 py-2 rounded-full font-medium font-Roboto hover:border-red hover:text-red">Payment</button>
        </div>
      </Container>

      {/* Contact Support */}
      <Container className="mt-[100px]">
        <div className="bg-[#FF6231] rounded-[20px] py-[60px] px-[40px] text-white text-center flex flex-col items-center gap-5">
          <h1 className="font-Darker font-extrabold text-[35px]">Still have questions?</h1>
          <p className="text-white/80 font-Darker text-[18px]">Contact our support team anytime.</p>
          <div className="flex gap-5">
            <button className="bg-white text-red px-6 py-3 rounded-full font-bold font-Roboto">Call Us</button>
            <button className="bg-transparent border border-white text-white px-6 py-3 rounded-full font-bold font-Roboto">Email Us</button>
          </div>
        </div>
      </Container>

      {/* Helpful Links */}
      <Container className="mt-[100px]">
        <div className="text-center mb-[60px]">
          <h1 className="font-Darker font-extrabold text-[35px] text-black">
            Helpful Resources
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px]">
          <div className="bg-white p-5 rounded-[10px] border border-gray-100">
            <h3 className="font-semibold font-Darker text-[20px]">User Guide</h3>
            <p className="text-gray-400 text-sm mt-1 font-Darker">Learn how to use features.</p>
          </div>
          <div className="bg-white p-5 rounded-[10px] border border-gray-100">
            <h3 className="font-semibold font-Darker text-[20px]">Video Tutorials</h3>
            <p className="text-gray-400 text-sm mt-1 font-Darker">Watch step-by-step guides.</p>
          </div>
          <div className="bg-white p-5 rounded-[10px] border border-gray-100">
            <h3 className="font-semibold font-Darker text-[20px]">Community Forum</h3>
            <p className="text-gray-400 text-sm mt-1 font-Darker">Ask questions to other users.</p>
          </div>
        </div>
      </Container>

      {/* CTA Section */}
      <Container className="mt-[100px] mb-[100px]">
        <div className="bg-[#1A1A1A] rounded-[20px] py-[60px] px-[40px] text-white text-center flex flex-col items-center gap-5">
          <h1 className="font-Darker font-extrabold text-[35px]">Ready to get started?</h1>
          <button className="text-white py-[16px] px-[35px] rounded-full font-bold bg-gradient-to-l from-[#FFA979] to-[#FF6231] font-Roboto">
            Download Now
          </button>
        </div>
      </Container>
    </div>
  )
}

export default FAQ
