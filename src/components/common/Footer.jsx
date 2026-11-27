import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import { Heart, Mail, Phone, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto border-t border-slate-800">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14">
          {/* Brand Info (4 of 12 cols to ensure wide logo never overlaps Explore) */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-4 pr-0 lg:pr-6">
            <div className="bg-white/95 p-2.5 rounded-xl inline-block shadow-sm">
              <Logo to="/" />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              LearnEase Pro delivers interactive, outcome-driven learning experiences with modern technologies, real-world projects, and dedicated mentorship.
            </p>
          </div>

          {/* Quick Links (2 of 12 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-amber-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-amber-400 transition">
                  All Courses
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-amber-400 transition">
                  News & Announcements
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-400 transition">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Categories (3 of 12 cols) */}
          <div className="lg:col-span-3">
            <h3 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">
              Top Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>Full Stack Web Development</li>
              <li>MERN Stack Mastery</li>
              <li>Cloud Computing & DevOps</li>
              <li>Data Science & Python</li>
              <li>Mobile App Development</li>
            </ul>
          </div>

          {/* Contact Details (3 of 12 cols) */}
          <div className="lg:col-span-3">
            <h3 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Mumbai, Maharashtra, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>+91 11111 22222</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>support@learneasepro.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} PERFECT LEARN / LearnEase Pro. All rights reserved.</p>
          <p className="flex items-center gap-1 mt-2 md:mt-0">
            MERN Stack Capstone Project
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
