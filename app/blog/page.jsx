import React from 'react'
import Container from '../components/Container'
import { GoDotFill } from 'react-icons/go'

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: "Development courses",
      desc: "Culpa non ex tempor qui nulla laborum. Laboris culpa ea incididunt dolore ipsum tempor duis do ullamco eiusmod officia magna ad id.",
      date: "May 9, 2026",
      image: "/Card01.svg"
    },
    {
      id: 2,
      title: "Design tips for modern apps",
      desc: "Culpa non ex tempor qui nulla laborum. Laboris culpa ea incididunt dolore ipsum tempor duis do ullamco eiusmod officia magna ad id.",
      date: "May 8, 2026",
      image: "/Card02.svg"
    },
    {
      id: 3,
      title: "Boost your productivity",
      desc: "Culpa non ex tempor qui nulla laborum. Laboris culpa ea incididunt dolore ipsum tempor duis do ullamco eiusmod officia magna ad id.",
      date: "May 7, 2026",
      image: "/Card03.svg"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-[url('/Homebanner.png')] bg-no-repeat bg-top bg-contain h-dvh ">
        <Container className={`pt-[256px]`}>
          <div className=" flex items-center gap-[15px]">
            <div className=" text-red flex gap-[2px]">
              <GoDotFill className=" text-[12px]" />
              <GoDotFill className=" text-[12px]" />
            </div>{" "}
            <h1 className=" uppercase text-red text-[12px] font-Roboto font-medium tracking-wide">
              our blog
            </h1>
          </div>
          <div className=" flex flex-col gap-y-10 mt-5">
            <h1 className=" font-Darker font-extrabold text-[65px] max-w-[650px] leading-[110%] text-white tracking-wide">
              Read our latest articles and updates
            </h1>
            <p className="max-w-[350px] tex-[28px] font-medium font-Darker text-white">
              Stay updated with the latest trends and tutorials in development.
            </p>
          </div>
        </Container>
      </div>

      {/* Blog Grid */}
      <Container className="mt-[100px] mb-[100px]">
        <div className=" flex gap-[30px] flex-wrap justify-center">
          {posts.map((post) => (
            <div key={post.id} className=" bg-white px-10 py-[50px] rounded-[20px] shadow-md w-[350px]">
              <img src={post.image} alt={post.title} />
              <div className=" mt-5 text-sm text-gray-400 font-Roboto">{post.date}</div>
              <h1 className=" mt-3 text-[28px] font-Darker font-semibold text-black">
                {post.title}
              </h1>
              <p className=" text-gray-400 max-w-[280px] mt-3 font-Darker">
                {post.desc}
              </p>
              <button className=" mt-5 text-red font-medium font-Roboto hover:underline">
                Read more →
              </button>
            </div>
          ))}
        </div>
      </Container>

      {/* Featured Post */}
      <Container className="mt-[100px]">
        <div className="text-center mb-[60px]">
          <div className="flex justify-center items-center gap-[10px]">
            <div className="text-red flex gap-[2px]">
              <GoDotFill className="text-[12px]" />
              <GoDotFill className="text-[12px]" />
            </div>
            <h1 className="uppercase text-red text-[12px] font-Roboto font-medium tracking-wide">
              Featured
            </h1>
          </div>
          <h1 className="font-Darker font-extrabold text-[45px] text-black mt-2">
            Editors Choice
          </h1>
        </div>
        <div className="bg-white rounded-[20px] shadow-md overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-1/2 bg-gray-100 flex items-center justify-center p-10">
            <img src="/PopularLikeImg.svg" alt="Featured" className="max-h-[300px]" />
          </div>
          <div className="md:w-1/2 p-10 flex flex-col justify-center">
            <span className="text-red font-Roboto text-sm font-medium">May 5, 2026</span>
            <h2 className="font-Darker font-extrabold text-[32px] text-black mt-2 leading-tight">
              The future of mobile application development in 2026
            </h2>
            <p className="text-gray-400 font-Darker mt-3">
              Culpa non ex tempor qui nulla laborum. Laboris culpa ea incididunt dolore ipsum tempor duis do ullamco eiusmod officia magna ad id.
            </p>
            <button className="mt-5 text-red font-medium font-Roboto hover:underline self-start">
              Read Article →
            </button>
          </div>
        </div>
      </Container>

      {/* Categories */}
      <Container className="mt-[100px]">
        <div className="text-center mb-[60px]">
          <h1 className="font-Darker font-extrabold text-[45px] text-black">
            Browse by Category
          </h1>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-[20px]">
          <div className="bg-white p-5 rounded-[15px] shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow cursor-pointer">
            <h3 className="font-Darker font-semibold text-[20px]">Development</h3>
          </div>
          <div className="bg-white p-5 rounded-[15px] shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow cursor-pointer">
            <h3 className="font-Darker font-semibold text-[20px]">Design</h3>
          </div>
          <div className="bg-white p-5 rounded-[15px] shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow cursor-pointer">
            <h3 className="font-Darker font-semibold text-[20px]">Marketing</h3>
          </div>
          <div className="bg-white p-5 rounded-[15px] shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow cursor-pointer">
            <h3 className="font-Darker font-semibold text-[20px]">Tutorials</h3>
          </div>
        </div>
      </Container>

      {/* Newsletter */}
      <Container className="mt-[100px]">
        <div className="bg-[#FF6231] rounded-[20px] py-[60px] px-[40px] text-white text-center flex flex-col items-center gap-5">
          <h1 className="font-Darker font-extrabold text-[45px]">Join our Newsletter</h1>
          <p className="text-white/80 font-Darker text-[18px] max-w-[500px]">
            Get the latest articles and tutorials delivered straight to your inbox.
          </p>
          <div className="flex gap-3 mt-3 w-full max-w-[500px]">
            <input type="email" placeholder="Your Email" className="flex-1 rounded-full px-5 py-3 text-black focus:outline-none" />
            <button className="bg-black text-white px-7 py-3 rounded-full font-bold hover:bg-gray-900 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </Container>

      {/* Popular Posts */}
      <Container className="mt-[100px] mb-[100px]">
        <div className="text-center mb-[60px]">
          <h1 className="font-Darker font-extrabold text-[45px] text-black">
            Popular Posts
          </h1>
        </div>
        <div className="flex flex-col gap-5 max-w-[800px] mx-auto">
          <div className="bg-white p-5 rounded-[15px] shadow-sm border border-gray-100 flex gap-5 items-center">
            <div className="w-[80px] h-[80px] bg-gray-100 rounded-[10px] flex-shrink-0"></div>
            <div>
              <span className="text-gray-400 text-sm font-Roboto">May 1, 2026</span>
              <h3 className="font-Darker font-semibold text-[20px] text-black">10 Tips for better UI design</h3>
            </div>
          </div>
          <div className="bg-white p-5 rounded-[15px] shadow-sm border border-gray-100 flex gap-5 items-center">
            <div className="w-[80px] h-[80px] bg-gray-100 rounded-[10px] flex-shrink-0"></div>
            <div>
              <span className="text-gray-400 text-sm font-Roboto">April 28, 2026</span>
              <h3 className="font-Darker font-semibold text-[20px] text-black">Understanding Next.js App Router</h3>
            </div>
          </div>
        </div>
      </Container>

      {/* CTA Section */}
      <Container className="mt-[100px] mb-[100px]">
        <div className="bg-[#1A1A1A] rounded-[20px] py-[80px] px-[40px] text-white text-center flex flex-col items-center gap-5">
          <h1 className="font-Darker font-extrabold text-[45px] max-w-[600px] leading-[110%]">
            Start writing your own story
          </h1>
          <p className="text-gray-400 font-Darker text-[18px] max-w-[400px]">
            Join our community and share your knowledge.
          </p>
          <button className="mt-5 text-white py-[16px] px-[35px] rounded-full font-bold bg-gradient-to-l from-[#FFA979] to-[#FF6231]">
            Join Now
          </button>
        </div>
      </Container>
    </div>
  )
}

export default Blog
