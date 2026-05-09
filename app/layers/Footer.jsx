import React from "react";
import Container from "../components/Container";
import Link from "next/link";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-white border-t border-gray-100 py-[80px]">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-[50px]">
          {/* Logo and Info */}
          <div className="flex flex-col gap-5">
            <img src="/Logo.svg" alt="Logo" className="w-[150px]" />
            <p className="text-gray-400 font-Darker text-[16px] max-w-[250px]">
              Laboris culpa ea incididunt dolore ipsum tempor duis do ullamco eiusmod officia magna ad id.
            </p>
            <div className="flex gap-4 text-gray-400">
              <a href="#" className="hover:text-red transition-colors"><FaFacebookF /></a>
              <a href="#" className="hover:text-red transition-colors"><FaTwitter /></a>
              <a href="#" className="hover:text-red transition-colors"><FaInstagram /></a>
              <a href="#" className="hover:text-red transition-colors"><FaLinkedinIn /></a>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h3 className="font-Darker font-bold text-[20px] text-black mb-5">Quick Links</h3>
            <ul className="flex flex-col gap-3 text-gray-400 font-Darker text-[16px]">
              <li><Link href="/" className="hover:text-red transition-colors">Home</Link></li>
              <li><Link href="/blog" className="hover:text-red transition-colors">Blog</Link></li>
              <li><Link href="/download" className="hover:text-red transition-colors">Download</Link></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h3 className="font-Darker font-bold text-[20px] text-black mb-5">Support</h3>
            <ul className="flex flex-col gap-3 text-gray-400 font-Darker text-[16px]">
              <li><Link href="/faq" className="hover:text-red transition-colors">FAQ</Link></li>
              <li><Link href="/testimonials" className="hover:text-red transition-colors">Testimonials</Link></li>
              <li><Link href="/ui-screens" className="hover:text-red transition-colors">UI Screens</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-Darker font-bold text-[20px] text-black mb-5">Newsletter</h3>
            <p className="text-gray-400 font-Darker text-[16px] mb-4">
              Subscribe to get latest updates.
            </p>
            <div className="flex flex-col gap-3">
              <input type="email" placeholder="Your Email" className="border border-gray-200 rounded-full px-4 py-2 font-Darker focus:outline-none focus:border-red" />
              <button className="text-white py-[10px] px-[20px] rounded-full font-bold bg-gradient-to-l from-[#FFA979] to-[#FF6231] text-sm">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-100 mt-[50px] pt-[30px] flex flex-col md:flex-row justify-between items-center text-gray-400 font-Darker text-[14px]">
          <p>© 2026 Upland. All rights reserved.</p>
          <div className="flex gap-5 mt-3 md:mt-0">
            <a href="#" className="hover:text-red transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-red transition-colors">Terms of Service</a>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Footer;
